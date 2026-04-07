import { LucideLock, LucideMail, LucideUser } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Field, FieldGroup } from "~/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "~/components/ui/input-group";
import { Separator } from "~/components/ui/separator";

interface UserSignUpFormProps {
  onSubmit?: (username: string, password: string) => void;
  onChangeForm?: () => void;
}

export function UserSignUpForm({ onSubmit, onChangeForm }: UserSignUpFormProps) {
  return (
    <>
      <FieldGroup className="py-6">
        <Field>
          <InputGroup>
            <InputGroupInput name="username" placeholder="Enter you username" />
            <InputGroupAddon>
              <LucideUser />
            </InputGroupAddon>
          </InputGroup>
        </Field>
        <Field>
          <InputGroup>
            <InputGroupInput name="email" placeholder="Enter your email address" />
            <InputGroupAddon>
              <LucideMail />
            </InputGroupAddon>
          </InputGroup>
        </Field>
        <Field>
          <InputGroup>
            <InputGroupInput type="password" name="password" placeholder="Enter your Password" />
            <InputGroupAddon>
              <LucideLock />
            </InputGroupAddon>
          </InputGroup>
        </Field>
      </FieldGroup>

      <div className="flex flex-col gap-3 py-6">
        <Button className="block" onClick={() => onSubmit?.("", "")}>
          Create Account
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
          All really have an account?{" "}
          <button className="text-foreground hover:text-primary" onClick={onChangeForm}>
            Sign in
          </button>
        </p>
      </div>
    </>
  );
}
