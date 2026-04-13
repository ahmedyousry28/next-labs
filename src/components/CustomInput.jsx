const CustomInput = ({ name, labelTitle, value, handleChange }) => {
  return (
    <div className=" flex flex-col gap-1 my-2">
      <label htmlFor={name} className="text-blue-700">
        {labelTitle}
      </label>
      <input
        id={name}
        name={name}
        value={value}
        onChange={(e) => handleChange(e)}
        className="input outline-0 w-full text-black"
      />
    </div>
  );
};

export default CustomInput;
