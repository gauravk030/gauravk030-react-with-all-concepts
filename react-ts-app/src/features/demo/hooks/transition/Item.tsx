import { useTransition } from "react";

type ItemProps = {
  action: (value: string) => Promise<void>;
};

export default function Item({ action }: ItemProps) {
  const [isPending, startTransition] = useTransition();

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    // Await async callback inside transition
    startTransition(async () => {
      await action(event.target.value);
    });
  }

  return (
    <div className="item">
      <span>Eras Tour Tickets</span>
      <label htmlFor="quantity">Quantity: </label>
      <input
        id="quantity"
        type="number"
        onChange={handleChange}
        defaultValue={1}
        min={1}
      />
      {isPending && <span style={{ marginLeft: "8px" }}>⏳ Updating...</span>}
    </div>
  );
}
