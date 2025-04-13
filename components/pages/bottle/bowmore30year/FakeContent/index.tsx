
export default function FakeContent() {
  return (
    <section>
      <div className="container">
        {new Array(20).fill(0).map((_, index) => (
          <div key={index} className="fake-item">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus amet corporis cum debitis
            distinctio dolores dolorum eligendi modi nihil obcaecati officiis qui quis ratione reiciendis repellat
            sint sunt, suscipit unde, vel vero? Accusantium consectetur cumque, delectus et fugit labore numquam
            quas quod repudiandae veritatis. Ad, autem beatae eaque eius, explicabo illum iste iusto recusandae
            sint tempore totam unde voluptates voluptatum. Aspernatur assumenda culpa cupiditate distinctio dolor
            dolore eos eveniet facere fuga hic illum ipsam, nostrum optio quas quod ratione, repellat repudiandae
            soluta vel voluptas? Alias architecto dignissimos ducimus eaque error eveniet facilis harum illum in
            officiis. Accusantium aliquam cum earum eveniet exercitationem expedita inventore itaque libero,
            maiores nesciunt odit officia pariatur quae quam ratione saepe suscipit veniam voluptatibus! Ad
            aliquid animi dolorem dolorum eos laborum laudantium natus, provident. Accusantium architecto
            cupiditate, eligendi enim esse et explicabo in, laboriosam maxime molestiae officia omnis porro
            quibusdam suscipit ullam? Assumenda maxime modi sit.
          </div>
        ))}
      </div>
    </section>
  )
}
