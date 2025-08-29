export async function generateStaticParams() {
  return [{ articleId: "1" }, { articleId: "2" }, { articleId: "3" }];
}
interface Props {
  params: Promise<{ articleId: string }>;
  searchParams: Promise<{ lang: "ru" | "en" }>;
}
export default async function ArticleInfo({ params }: Props) {
  const { articleId } = await params;
  return (
    <div>
      <div className="p-4 borser-2 border-red-200">
        <h1 className="text-4xl font-semibold mb-5">
          Article ID - {articleId}
        </h1>
        <p className="text-red-500 font-semibold text-3xl">
          Rendered at -{new Date().toLocaleString()}
        </p>
      </div>
    </div>
  );
}
