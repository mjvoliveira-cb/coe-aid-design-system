import {
  Button,
  Input,
  type ButtonProps,
  type InputProps,
} from "carlsberg-aid-design-system";

const action: ButtonProps = {
  type: "button",
  variant: "secondary",
  loading: false,
};
const field: InputProps = {
  label: "Project name",
  required: true,
  helperText: "Use a short name.",
};

export function ConsumerApiExample() {
  return (
    <>
      <Button {...action}>Cancel</Button>
      <Input {...field} />
    </>
  );
}
