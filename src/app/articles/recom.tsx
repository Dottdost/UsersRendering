export default async function Recom() {
  await new Promise((res) => setTimeout(res, 2000));

  return (
    <div>
      <h2 className="text-3xl font-bold text-red-200 mb-5">Recommeded</h2>
      <p className="text-xl font-semibold">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit, quod
        perferendis quis voluptatem enim eveniet incidunt nobis aliquid sunt
        deleniti aperiam repellat nihil cupiditate quas vitae ipsa cumque,
        explicabo ad. vvvd dvsbzzzzzzzz Lorem ipsum dolor sit amet, consectetur
        adipisicing elit. Cumque facilis voluptas ipsa nostrum officia
        aspernatur optio dolorem, obcaecati aliquam molestias ipsum
        necessitatibus itaque, veritatis laboriosam assumenda voluptates?
        Provident, nulla voluptates?
      </p>
    </div>
  );
}
