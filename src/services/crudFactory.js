const pool = require('../config/db');

const createCrudService = ({ table, primaryKey, columns }) => {
  const getAll = async (filters = {}) => {
    const params = [];
    const conditions = [];

    for (const column of columns) {
      if (filters[column] !== undefined && filters[column] !== '') {
        params.push(filters[column]);
        conditions.push(`${column} = $${params.length}`);
      }
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const result = await pool.query(
      `SELECT * FROM ${table} ${where} ORDER BY ${primaryKey}`,
      params
    );
    return result.rows;
  };

  const getById = async (id) => {
    const result = await pool.query(
      `SELECT * FROM ${table} WHERE ${primaryKey} = $1`,
      [id]
    );
    return result.rows[0] || null;
  };

  const create = async (body) => {
    const usedColumns = columns.filter((column) =>
      Object.prototype.hasOwnProperty.call(body, column)
    );

    if (usedColumns.length === 0) {
      throw new Error('Tidak ada data yang dapat ditambahkan');
    }

    const params = usedColumns.map((column) => body[column]);
    const placeholders = params.map((_, index) => `$${index + 1}`);
    const result = await pool.query(
      `INSERT INTO ${table} (${usedColumns.join(', ')})
       VALUES (${placeholders.join(', ')})
       RETURNING *`,
      params
    );
    return result.rows[0];
  };

  const update = async (id, body) => {
    const fields = [];
    const params = [];

    for (const column of columns) {
      if (Object.prototype.hasOwnProperty.call(body, column)) {
        params.push(body[column]);
        fields.push(`${column} = $${params.length}`);
      }
    }

    if (fields.length === 0) {
      return getById(id);
    }

    params.push(id);
    const result = await pool.query(
      `UPDATE ${table}
       SET ${fields.join(', ')}
       WHERE ${primaryKey} = $${params.length}
       RETURNING *`,
      params
    );
    return result.rows[0] || null;
  };

  const remove = async (id) => {
    const result = await pool.query(
      `DELETE FROM ${table} WHERE ${primaryKey} = $1 RETURNING *`,
      [id]
    );
    return result.rows[0] || null;
  };

  return { getAll, getById, create, update, remove };
};

module.exports = createCrudService;
