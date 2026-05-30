
export default function Card({ title, value ,icons}) {
  return (
    <div className=" p-5 rounded-xl shadow">
      <h3 className="">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
      <div>{icons}</div>
    </div>
  );
}