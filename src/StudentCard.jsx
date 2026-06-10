function StudentCard(props) {
  return (
    <div className="card">
      <h2>Student Name: {props.name}</h2>
      <p>Learning React using JSX, State, and Props.</p>
    </div>
  );
}

export default StudentCard;