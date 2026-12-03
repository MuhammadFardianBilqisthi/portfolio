const HttpError = require('../utils/httpError');

// Memuat record berdasarkan :id ke req.record, atau 404 jika tidak ada
module.exports = (Model, label) => async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const record = Number.isInteger(id) && id > 0 ? await Model.findByPk(id) : null;
    if (!record) throw new HttpError(404, `${label} tidak ditemukan`);
    req.record = record;
    next();
  } catch (error) {
    next(error);
  }
};
