import { redirect } from "next/navigation";
import { cookies } from "next/headers";

async function login(formData: FormData) {
  "use server";
  const password = String(formData.get("password") || "");
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    throw new Error("ADMIN_PASSWORD env not set");
  }
  if (password !== expected) {
    redirect("/admin/login?error=1");
  }
  cookies().set("patw_admin", password, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 12, // 12 小时
    path: "/"
  });
  redirect("/admin");
}

export default function LoginPage({
  searchParams
}: {
  searchParams: { error?: string };
}) {
  return (
    <div className="mx-auto max-w-sm px-6 py-32">
      <h1 className="text-3xl font-semibold tracking-tighter2">管理后台登录</h1>
      <p className="mt-3 text-ink-soft text-sm">
        密码 = 你在环境变量里配的 <code className="font-mono">ADMIN_PASSWORD</code>
      </p>
      <form action={login} className="mt-8 flex flex-col gap-3">
        <input
          name="password"
          type="password"
          required
          autoFocus
          placeholder="管理员密码"
          className="bg-white border border-line px-4 py-3 rounded-xl focus:outline-none focus:border-ink"
        />
        <button
          type="submit"
          className="bg-ink text-paper px-6 py-3 rounded-xl font-medium hover:opacity-90"
        >
          登录
        </button>
        {searchParams.error && (
          <div className="text-red-600 text-sm">密码错误。</div>
        )}
      </form>
    </div>
  );
}
