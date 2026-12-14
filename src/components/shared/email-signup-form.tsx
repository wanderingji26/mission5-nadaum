"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { hero } from "@/lib/content";

type EmailSignupFormProps = {
  id: string; // 히어로와 최종 CTA에서 두 번 쓰니, label과 input을 잇는 id를 따로 받아요
};

// 필수 인터랙션: 이메일 폼 (히어로, 최종 CTA 두 곳에서 재사용)
// 미션 5: 형식 확인 + 완료 메시지까지만. 실제 저장은 미션 6에서 붙여요.
export function EmailSignupForm({ id }: EmailSignupFormProps) {
  const [email, setEmail] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO(3단계): 이메일 형식 확인 → 틀리면 안내 문구, 맞으면 완료 메시지 보여 주기
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-md flex-col gap-2">
      <Label htmlFor={id} className="sr-only">
        이메일
      </Label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id={id}
          type="email"
          placeholder="이메일 주소"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Button type="submit">{hero.primaryCta}</Button>
      </div>
    </form>
  );
}
