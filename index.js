function hello(name) {
  return `hello ${name}`;
}

function helloAll(names) {
  return names.map(hello);
}

module.exports = { hello, helloAll };

if (require.main === module) {
  console.log(hello("runner"));
}
