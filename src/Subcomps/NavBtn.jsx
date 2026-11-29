export default function NavBtn({ title, targetId }) {
  return <a className="NavBtn" href={`#${targetId}`}>{title}</a>;
}