"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { emailForm } from "@/lib/content";

type EmailSignupFormProps = {
  id: string; // 히어로와 최종 CTA에서 두 번 쓰니, label과 input을 잇는 id를 따로 받아요
};

// '글자@글자.글자' 모양인지 확인하는 간단한 규칙이에요.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 필수 인터랙션: 이메일 폼 (히어로, 최종 CTA 두 곳에서 재사용)
// 미션 5: 형식 확인 + 완료 메시지까지만. 실제 저장은 미션 6에서 붙여요.
export function EmailSignupForm({ id }: EmailSignupFormProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const errorId = `${id}-error`;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (value === "") {
      setError(emailForm.errorEmpty);
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setError(emailForm.errorInvalid);
      return;
    }

    // TODO(미션 6): 여기서 이메일을 저장해요.
    setError("");
    setDone(true);
  }

  if (done) {
    return (
      <div
        role="status"
        className="flex w-full max-w-md items-start gap-3 rounded-xl border bg-card p-4 text-left"
      >
        <CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
        <div>
          <p className="font-medium">{emailForm.successTitle}</p>
          <p className="text-sm text-muted-foreground">{emailForm.successBody}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-md flex-col gap-2">
      <Label htmlFor={id} className="sr-only">
        {emailForm.label}
      </Label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={emailForm.placeholder}
          value={email}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError(""); // 다시 입력하면 안내 문구를 지워요
          }}
          className="h-12 bg-card"
        />
        <Button type="submit" size="lg" className="h-12">
          {emailForm.submit}
        </Button>
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-left text-sm text-destructive">
          {error}
        </p>
      ) : (
        <p className="text-left text-sm text-muted-foreground">{emailForm.note}</p>
      )}
    </form>
  );
}
