const sendError = (res, code, message) =>
  res.status(code).json({ success: false, message });

const isValidId = (id) => /^\d+$/.test(String(id));

const createCrudController = ({
  label,
  primaryKey,
  service,
  requiredCreate = [],
  enumFields = {},
  integerFields = [],
}) => {
  const validateEnumAndIntegers = (res, body) => {
    for (const [field, allowed] of Object.entries(enumFields)) {
      if (body[field] !== undefined && !allowed.includes(body[field])) {
        sendError(res, 400, `${field} harus salah satu dari: ${allowed.join(', ')}`);
        return false;
      }
    }

    for (const field of integerFields) {
      if (
        body[field] !== undefined &&
        body[field] !== null &&
        !/^\d+$/.test(String(body[field]))
      ) {
        sendError(res, 400, `${field} harus berupa bilangan bulat`);
        return false;
      }
    }

    return true;
  };

  const handleError = (res, err) => {
    console.error(err);
    if (err.code === '23505') {
      return sendError(res, 409, `Data ${label} sudah ada`);
    }
    if (err.code === '23503') {
      return sendError(res, 409, `Referensi data ${label} tidak ditemukan`);
    }
    if (err.code === '23514') {
      return sendError(res, 400, `Data ${label} tidak valid`);
    }
    return sendError(res, 500, 'Terjadi kesalahan pada server');
  };

  const getAll = async (req, res) => {
    try {
      const data = await service.getAll(req.query);
      res.status(200).json({
        success: true,
        message: `Data ${label} berhasil diambil`,
        data,
      });
    } catch (err) {
      handleError(res, err);
    }
  };

  const getById = async (req, res) => {
    try {
      const id = req.params[primaryKey];
      if (!isValidId(id)) {
        return sendError(res, 400, `ID ${label} tidak valid`);
      }

      const data = await service.getById(id);
      if (!data) {
        return sendError(res, 404, `${label} tidak ditemukan`);
      }

      res.status(200).json({
        success: true,
        message: `Data ${label} berhasil diambil`,
        data,
      });
    } catch (err) {
      handleError(res, err);
    }
  };

  const create = async (req, res) => {
    try {
      const missing = requiredCreate.filter((field) => {
        const value = req.body[field];
        return value === undefined || value === null ||
          (typeof value === 'string' && !value.trim());
      });

      if (missing.length > 0) {
        return sendError(res, 400, `Field wajib diisi: ${missing.join(', ')}`);
      }
      if (!validateEnumAndIntegers(res, req.body)) return;

      const data = await service.create(req.body);
      res.status(201).json({
        success: true,
        message: `${label} berhasil ditambahkan`,
        data,
      });
    } catch (err) {
      handleError(res, err);
    }
  };

  const update = async (req, res) => {
    try {
      const id = req.params[primaryKey];
      if (!isValidId(id)) {
        return sendError(res, 400, `ID ${label} tidak valid`);
      }
      if (!validateEnumAndIntegers(res, req.body)) return;

      const data = await service.update(id, req.body);
      if (!data) {
        return sendError(res, 404, `${label} tidak ditemukan`);
      }

      res.status(200).json({
        success: true,
        message: `Data ${label} berhasil diperbarui`,
        data,
      });
    } catch (err) {
      handleError(res, err);
    }
  };

  const remove = async (req, res) => {
    try {
      const id = req.params[primaryKey];
      if (!isValidId(id)) {
        return sendError(res, 400, `ID ${label} tidak valid`);
      }

      const data = await service.remove(id);
      if (!data) {
        return sendError(res, 404, `${label} tidak ditemukan`);
      }

      res.status(200).json({
        success: true,
        message: `${label} berhasil dihapus`,
        data,
      });
    } catch (err) {
      handleError(res, err);
    }
  };

  return { getAll, getById, create, update, remove };
};

module.exports = createCrudController;
