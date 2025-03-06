const Button = (props) => {
  return (
    <button
      key={props?.key}
      onClick={props?.onClick}
      disabled={props?.disabled}
      className={`${props?.classStyles} text-md cursor-pointer py-2 px-4 sm:text-2xl sm:py-4 sm:px-8 text-center font-black text-stone-100 bg-stone-700 rounded-xl border-2 border-stone-600 shadow-inner shadow-amber-50 transition duration-350 ease-in-out transform hover:scale-100 hover:text-stone-700 hover:bg-stone-300 disabled:cursor-not-allowed`}
    >
      {props?.text}
    </button>
  );
};

export default Button;
