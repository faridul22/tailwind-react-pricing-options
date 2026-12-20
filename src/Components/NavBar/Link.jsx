const Link = ({ route }) => {
  return (
    <li className="lg:mr-10 px-4 hover:bg-amber-400 rounded-sm">
      <a href={route.path}>{route.name}</a>
    </li>
  );
};

export default Link;
