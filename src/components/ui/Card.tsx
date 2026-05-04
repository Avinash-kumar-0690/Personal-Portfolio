const Card = ({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?:number;

}) => {
  return (
    <>
      <div
      id={`${id}`}
        className={`relative
      rounded-xl
      border border-purple-500/20
      bg-[#14052e]/40
      backdrop-blur-lg
      p-6
      shadow-lg
      transition-all
      duration-300
      hover:border-purple-400/40
      hover:shadow-purple-900/30 ${className || ''} flex flex-col justify-between`}
      

      >
        {children}
      </div>
    </>
  );
};

export default Card;
