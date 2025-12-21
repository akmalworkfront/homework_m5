import { Card } from "antd";

export default function UserCard({user}) {
  return (
    <Card className="block"  title={user.name}>

      <h2>age: {user.age}</h2>
      <h3>city: {user.city}</h3>

    </Card>
  )
}
