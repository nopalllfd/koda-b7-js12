const URI = 'https://jsonplaceholder.typicode.com/users';

console.log('Menggunakan async await & built in');
const getData = async (uri) => {
  try {
    const response = await fetch(uri);
    if (!response.ok) {
      throw new Error(`Response status ${response.status}`);
    }
    const result = await response.json();
    const updatedUser = result.map((user) => {
      return {
        ...user,
        email: user.email.toLowerCase(),
      };
    });
    let arrEmail = updatedUser.map((user) => user.email);

    console.log(arrEmail);
  } catch (error) {
    console.log(error.message);
  }
};
getData(URI);

const conToLower = (str) => {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    let charCode = str.charCodeAt(i);
    if (charCode >= 65 && charCode <= 90) {
      result += String.fromCharCode(charCode + 32);
    } else {
      result += str[i];
    }
  }
  return result;
};

console.log(conToLower('NAUFAL'));

fetch(URI)
  .then((res) => {
    return res.json();
  })
  .then((body) => {
    const email = body.map((body) => conToLower(body.email));
    return email;
  })
  .then((email) => {
    console.log(email);
  })
  .catch((err) => {
    console.log(err.message);
  });

console.log('Menggunakan then catch');
