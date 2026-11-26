import Link from "next/link";


export default async function Home() {
  // const session = await auth();

  // if (session?.user) {
  //   void api.post.getLatest.prefetch();
  // }

  return (
    <main className="h-[100vh] bg-[url(/pseudo-logo.png)] bg-fixed bg-cover flex flex-col items-center">

        <h1 className="text-4xl mt-15">{">|>|>|> Em Construção <|<|<|< "}</h1>
  
        <h2>A unica coisa q tem por enquanto é isso aqui:</h2>

        <Link className="text-blue-600 underline" href={"/rpg"}>RPG</Link>
    </main>
  );
}
