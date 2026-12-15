import type { Alg } from "cubing/alg";
import { TwistyPlayer } from "cubing/twisty";
import { useEffect, useRef } from "react";

function ScramblePreview({ alg, width, height }: { alg: Alg, width: string, height: string }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const cube = new TwistyPlayer({
      alg: alg,
      visualization: "2D",
      controlPanel: "none",
      background: "none"
    })

    cube.style.maxHeight = height;
    cube.style.maxWidth = width;

    containerRef.current.replaceChildren(cube)

  }, [alg, width, height])

  return (
    <div ref={containerRef}/>
  )
}

export default ScramblePreview
