//NEW ASSIGNMENT ON DESTRUCTURING BY ZION
//QUESTION NO 1
const user1 ={
  name: "Ada",
  skills:["JS","Node"],
};
const processUser1 = ({name,skills}) => {
  const newSkills = [...skills,"React"]

  return `${name} knows ${newSkills.join(",")}`
}
console.log(processUser1(user1));

//QUESTION NO 2
const multiplyNumbers = (multiplier,...numbers) => {
  const collectedNumbers = [...numbers] 
  return collectedNumbers.map(num => num * multiplier)
}
console.log(multiplyNumbers(2,1,2,3))

// QUESTION NO 3
const student = {
  name: "John",
  scores: [70, 80],
  details: {
    class: "SS3"
  }
};
 const processStudent = (student) => {
  const {name,scores,details} = student
  const newScore = [90,...scores]
  return `${name} in ${details.class} scored ${newScore.join()}`
 }
 console.log(processStudent(student))

// //  QUESTION NO 4
const numbers = [1,2,3,4,5]
const processNumbers = (first,numbers,...rest) => {
const  newNumbers = [first,numbers,...rest]
return newNumbers.map(num => num * 2) 
}
console.log(processNumbers(1,2,3,4,5))

// QUESTION NO 5
const user2 = {
  name: "Ada",
  age: 25,
  role: "admin"
};
const updateUser = ({name,...rest}) => {
return {
  username: name,
  ...rest
}
}
console.log(updateUser(user2)); 

//QUESTION NO 6
const user = {
  name: "Ada",
  address: {
    city: "Lagos"
  }
};
const cloneUser = (user) => {
const newUser= {...user,address:{...user.address,
  city:"Abuja"
}

} 
return newUser;
}

console.log(cloneUser(user));

// EXPLANATION 
/* The original object doesn’t change because the spread operator only makes a shallow copy. Instead of creating completely new data, both objects still point to the same nested values */


//QUESTION NO 7
const users = [
  {
    name: "Ada",
    skills: ["JS"]
  },
  {
    name: "Sam",
    skills: ["Python"]
  }
];
const processUser = (users) => {
  const [firstUser,...restUsers] = users;
    const newFirstUser = {
      ...firstUser,
      skills: [...firstUser.skills,"React"]
    }
return {
  firstUser: newFirstUser, restUsers
  }
}
console.log(processUser(users))


// QUESTION NO 8
const sumAll = (...numbers) => {
  const sumNo = [...numbers]; 
  const [firstNo,...rest] = sumNo
  const sum = rest.reduce((sum,num) => sum + num, firstNo)
  return sum
}
console.log(sumAll(5,10,15))


//QUESTION NO 9
const data = {
  user: {
    info: {
      name: "Ada"
    },
    skills: ["JS"]
  }
};

const processData = (data) => {
  const {
    user: {
      info: { name },
      skills
    }
  } = data;

  return {
    name,
    skills: [...skills, "Node"]
  };
};

console.log(processData(data));


//QUESTION NO 10
const records1 = [
  {
    name: "Ada",
    scores: [10, 20]
  },
  {
    name: "Sam",
    scores: [30, 40]
  }
];

const records = [
  {
    name: "Ada",
    scores: [10, 20]
  },
  {
    name: "Sam",
    scores: [30, 40]
  }
];

const processRecords = (records) => {
  const [first, ...rest] = records;

  const { name, scores } = first;

  const combinedScores = [
    ...scores,
    ...rest.flatMap(record => record.scores)
  ];

  return {
    name,
    scores: combinedScores
  };
};

console.log(processRecords(records));