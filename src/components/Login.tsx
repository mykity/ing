import { useRef, useState } from "react";
type InputType = {
  email: string | undefined;
  password: string | undefined;
  checkbox: boolean | undefined;
};

export default function Login() {
  const [formState, setFormState] = useState<InputType>({
    email: "",
    password: "",
    checkbox: false,
  });
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const agreeRef = useRef<HTMLInputElement>(null);
  const handleForm = () => {
    setFormState({
      email: emailRef.current?.value ?? "",
      password: passwordRef.current?.value ?? "",
      checkbox: agreeRef.current?.checked ?? false,
    });
  };
  const handleButton = (e: React.FormEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!formState.email) {
      alert("이메일을 입력하세요");
      emailRef.current?.focus();
    } else if (!formState.password) {
      alert("패스워드를 입력하세요");
      passwordRef.current?.focus();
    } else if (formState.checkbox) {
      alert("약관에 동의해 주세요");
    }
    alert("로그인에 성공했습니다");
    return;
  };
  return (
    <>
      <div className="item-middle ">
        <div className="w-[375px]  rounded-lg bg-white border border-[#D1D1D1] py-10 px-[25px] text-[#4f4f4f]">
          <h1 className="text-xl font-bold mb-[10px]">Login Into App</h1>
          <p className="text-sm mb-5">Please enter your details to continue.</p>
          <form action="" className="grid gap-4" onChange={handleForm}>
            <input
              ref={emailRef}
              name="email"
              value={formState.email}
              type="email"
              className="input-style1"
              placeholder="someone@example.com"
            />
            <input
              ref={passwordRef}
              name="password"
              value={formState.password}
              type="password"
              className="input-style1"
              placeholder="Enter Password"
            />
            <div className="flex items-center gap-2">
              <input
                ref={agreeRef}
                checked={formState.checkbox}
                type="checkbox"
                id="chk"
                className="w-5 h-5 appearance-none border border-[#4f4f4f] bg-white checked:bg-[#4f4f4f] rounded-[5px] checked:bg-[url('./check-icon.svg')] checked:bg-no-repeat checked:bg-center"
              />
              <label htmlFor="chk">
                <span className="text-sm color-[#4f4f4f]">
                  I agree with <em className="not-italic font-bold">terms</em>{" "}
                  and <em className="not-italic font-bold">policies</em>.
                </span>
              </label>
            </div>
            <div className="mt-4 grid gap-4">
              <button
                type="submit"
                className="h-[44px] text-sm w-full bg-[#4F4F4F] text-[#F5F5F5] rounded-lg disabled:bg-[#BDBDBD] disabled:cursor-not-allowed"
                onSubmit={handleButton}
              >
                Log In
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
