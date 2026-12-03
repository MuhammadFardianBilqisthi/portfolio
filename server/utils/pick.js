// Ambil hanya field yang diizinkan dari body, supaya client tidak bisa mengisi id/createdAt
module.exports = function pick(source, allowedFields) {
  return Object.fromEntries(
    allowedFields.filter((field) => source[field] !== undefined).map((field) => [field, source[field]])
  );
};
