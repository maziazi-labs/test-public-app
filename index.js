function hello(name) {
  return `hello ${name}`;
}

module.exports = { hello };

if (require.main === module) {
  console.log(hello("runner"));
}
