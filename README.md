## 1. What is JSX, and why is it used?

**What is JSX**

JSX (**JavaScript XML**) হলো একটি syntax extension যেটা দেখতে HTML এর মতো।

এটি **React** এ ব্যবহার করা হয়।

JSX কোড ব্রাউজার সরাসরি বুঝতে পারে না, তাই এটাকে **React.createElement** এ রূপান্তর করা হয়।

**why is it used**

- সহজে পড়া ও লেখা যায় (HTML এর মতো দেখায়)।

- JSX এর মধ্যে **JavaScript expression** ব্যবহার করা যায় `{}` দিয়ে।

- Component বার বার ব্যবহার করা যাইজা

---

## 2. What is the difference between State and Props?

useState : useState এর ডাটা **Mutable**

Props: props এর ডাটা **Immutable**

---

## 3. What is the useState hook, and how does it work?

`useState` হলো একটি React hook যেটা দিয়ে component এর মধ্যে state ব্যবহার করা যায়।

```
const [state, setState] = useState(initialValue);

```

`state` ভেরিয়েবল বর্তমান মান ধরে রাখে।

`setState` ফাংশনের মাধ্যমে মান পরিবর্তন করা যায়।

মান পরিবর্তন হলে React component পুনরায় render করে নতুন মান দিয়ে।

---

## 4. How can you share state between components in React?

Components এর মধ্যে state ভাগ করার উপায়:

1. **Lift state up** – সাধারণ parent component এ state রাখা এবং props দিয়ে child এ পাঠানো।

2. **Props drilling** – একাধিক স্তরের মধ্যে props পাঠানো (বড় প্রজেক্টে জটিল হয়ে যায়)।

---

## 5. How is event handling done in React?

React এ event handling HTML এর মতো হলেও কিছু পার্থক্য আছে:

- Event নামগুলো **camelCase** এ হয় (যেমনঃ `onClick`, `onChange`)।

- Event handler হিসেবে string নয়, function দিতে হয়।

```
function App() {
const handleClick = () => {
alert("click me");
};

return <button onClick={handleClick}>Click Me</button>;
}
```

---`;
