/** A pack in the cart. The picture keeps its own shape, so that its soft shadow fades at its own edges. */
export function CartPicture({ src }: { src: string }) {
  return (
    <span className="flex aspect-[4/3] items-center justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="melt max-h-full max-w-full" />
    </span>
  );
}
