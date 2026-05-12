const CurveGlowLine = () => {
  return (

    <div className="glass-curve-wrapper w-full sm:w-11/12 overflow-hidden">
      <svg
        viewBox="0 0 1440 320"
    
        preserveAspectRatio="none" 
        className="glass-curve-svg w-full h-25 md:h-50"
      >
        <path
          fill="none"
          stroke="rgba(255, 255, 255, 0.48)"
          strokeWidth="2"
          d="M0,160 C320,300 1120,0 1440,160"
        />
        <path
          fill="none"
          stroke="rgba(122, 62, 251, 0.3)"
          strokeWidth="10"
          style={{ filter: "blur(15px)" }}
          d="M0,160 C320,300 1120,0 1440,160"
        />
      </svg>
    </div>
  );
};

export default CurveGlowLine;