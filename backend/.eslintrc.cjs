module.exports = {
  env: {
    node: true,
    es2021: true,
    jest: true,
  },
  parserOptions: {
    ecmaVersion: 2021,
  },
  extends: "airbnb-base",
  rules: {
    "no-console": "off",
    "no-underscore-dangle": "off",
  },
};
