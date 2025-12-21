import UserCard from "./UserCard";

export default function UsersList() {

  const users = [
    { name: "Akmal", age: 28, city: "Karakol", active: true },
    { name: "Aibek", age: 32, city: "Bishkek", active: false },
    { name: "Timur", age: 25, city: "Osh", active: true },
    { name: "Ruslan", age: 30, city: "Tokmok", active: true },
    { name: "Azamat", age: 35, city: "Naryn", active: false },
    { name: "Bekzat", age: 22, city: "Jalal-Abad", active: true },
    { name: "Eldar", age: 40, city: "Talas", active: false },
    { name: "Mirlan", age: 27, city: "Kant", active: true },
    { name: "Samat", age: 34, city: "Batken", active: false }
  ];

  return (
    <div className="user-list">

      {
        users?.map((el) => (el.active && <UserCard key={el.name} user={el} />))
      }

    </div>
  )
}
