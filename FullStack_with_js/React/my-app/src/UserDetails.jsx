import ProfileImg from "./ProfileImg";
export function UserDetails({ details= {name: '', img:'', imgAlt:'', city: ''}}) {
    const obj = details
    const people = [
        {
            id: 1,
            name: "Riya",
            profession: "Student"
        },
        {
            id: 2,
            name: "Rohit",
            profession: "Engineer"
        }
];

const listItems = people.map(person => <li>{person.id} - {person.name} {`(${person.profession})`}</li>
  );
  return (
  <ul>
    {listItems}
    </ul>
    );
}

export default UserDetails;