import { LucideLock, LucideUser } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Field, FieldGroup } from "~/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "~/components/ui/input-group";
import { Separator } from "~/components/ui/separator";

interface UserSignInFormProps {
  onSubmit?: (username: string, password: string) => void;
  onChangeForm?: () => void;
}

export function UserSignInForm({ onSubmit, onChangeForm }: UserSignInFormProps) {
  return (
    <>
      <FieldGroup className="py-6">
        <Field>
          <InputGroup>
            <InputGroupInput name="username" placeholder="Username" />
            <InputGroupAddon>
              <LucideUser />
            </InputGroupAddon>
          </InputGroup>
        </Field>
        <Field>
          <InputGroup>
            <InputGroupInput type="password" name="password" placeholder="Password" />
            <InputGroupAddon>
              <LucideLock />
            </InputGroupAddon>
          </InputGroup>
        </Field>
      </FieldGroup>

      <div className="flex flex-col gap-3 py-6">
        <Button className="block" onClick={() => onSubmit?.("", "")}>
          Sign In
        </Button>
        <div className="flex items-center">
          <Separator className="grow data-horizontal:w-auto" />
          <span className="px-3 text-xs text-muted-foreground">Or</span>
          <Separator className="grow data-horizontal:w-auto" />
        </div>
        <Button variant="outline" className="block">
          Continue with Github
        </Button>
        <p className="text-xs text-center text-muted-foreground">
          Don't have an account?{" "}
          <button className="text-foreground hover:text-primary" onClick={onChangeForm}>
            Sign up
          </button>
        </p>
      </div>
    </>
  );
}
