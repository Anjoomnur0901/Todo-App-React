const todoDate = new Date();
const currentyear = todoDate.getFullYear();


function Card(props) {
  const { title, description } = props;
  return (
    <div className="card">
      <h3 className="cardTitle">Title: {title}</h3>
      <p className="cardDescription">Description: {description}</p>
      <p className="cardFooter">Year: {currentyear}</p>
    </div>
  );
}
export default Card;