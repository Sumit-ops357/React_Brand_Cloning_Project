const Button = ({ text, icon, className = "" }) => {
  return (
    <button className={`primary-button ${className}`.trim()}>
      {icon}
      {text}
    </button>
  );
};

export default Button;