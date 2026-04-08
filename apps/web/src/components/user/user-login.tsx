import { AnimatePresence, motion, TargetAndTransition } from "motion/react";
import { useState } from "react";
import { Logo } from "../common/logo";
import { PileCard } from "../common/pile-card";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { UserSignInForm } from "./form/sign-in";
import { UserSignUpForm } from "./form/sign-up";

export function UserLogin() {
  const [isSignIn, setIsSignIn] = useState<boolean>(true);

  const initial = { opacity: 0, filter: "blur(8px)", x: "50%" };
  const exit = { opacity: 0, filter: "blur(8px)", x: "-50%" };
  const animation: TargetAndTransition = {
    opacity: 1,
    filter: "blur(0)",
    x: 0,
    transition: { delay: 0.2, type: "spring", bounce: 0.5, visualDuration: 0.3 },
  };

  return (
    <PileCard className="flex flex-col gap-3">
      <h3 className="font-bold">Hi, there ~</h3>
      <p className="text-sm text-muted-foreground">
        Sign in to start your memos, parse links instantly, and generate info cards.
      </p>

      <Dialog onOpenChange={() => setIsSignIn(true)}>
        <DialogTrigger asChild>
          <Button className="block">Sign In</Button>
        </DialogTrigger>
        <DialogContent showCloseButton={false} className="p-1 bg-card/25 ">
          <div className="relative p-6 rounded-3xl ring ring-ring/35 overflow-hidden">
            <DialogHeader className="flex flex-col items-center py-4">
              <Logo />
              <DialogTitle className="font-brand text-xl mt-2">
                Sign {isSignIn ? "In" : "Up"} Pimo
              </DialogTitle>
              <DialogDescription className="text-xs">
                {isSignIn
                  ? "Sign in to start your memos."
                  : "We just need a few details to get you started."}
              </DialogDescription>
            </DialogHeader>

            <AnimatePresence initial={false} mode="popLayout">
              {isSignIn ? (
                <motion.div key="sign-in" initial={initial} animate={animation} exit={exit}>
                  <UserSignInForm onChangeForm={() => setIsSignIn(false)} />
                </motion.div>
              ) : (
                <motion.div key="sign-up" initial={initial} animate={animation} exit={exit}>
                  <UserSignUpForm onChangeForm={() => setIsSignIn(true)} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </DialogContent>
      </Dialog>
    </PileCard>
  );
}
