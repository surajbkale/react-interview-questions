function TextInput({
  title,
  state,
  setState,
}: {
  title: string;
  state: number;
  setState: (e: number) => void;
}) {
  return (
    <>
      <span className="title">{title}</span>
      <input
        type="number"
        value={state}
        onChange={(e) => setState(e.target.value as unknown as number)}
        placeholder={title}
      />
    </>
  );
}

export default TextInput;
