import MiniModel from './MiniModel'

export default function FloatingImage({ item, open, onClick }) {
  return (
    <div
      style={{
        position: 'absolute',
        top: item.y,
        left: item.x,
        zIndex: 10,
      }}
    >
      {/* CLICKABLE IMAGE */}
      <img
        src={item.image}
        onClick={onClick}
        style={{
          width: 700,          // adjust per image if needed also if you put 2200 it becomes fun aheehhehe
          height: 'auto',
          cursor: 'pointer',
          display: 'block',
        }}
      />

      {/* PANEL ON TOP OF IMAGE */}
      {open && (
        <div
          style={{
            position: 'absolute',
            top: -10,            // slightly above the image
            left: 0,             // aligned to image left
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            zIndex: 20,
            pointerEvents: 'none', // text panel doesn’t block clicks
          }}
        >
          {/* TEXT */}
          <div
            style={{
              width: 700,          // fits nicely on top of image width
              fontSize: 18,
              fontWeight: 500,
              lineHeight: 60,
              color: 'white',
              textAlign: 'left',
              background: 'rgba(0,0,0,0.75)',
              whiteSpace: 'normal',
              wordBreak: 'break-word',
              overflowWrap: 'break-word',
              fontFamily: "monospace"
            }}
          >
            {item.text}
          </div>

          {/* Mini model or WEBP (optional) */}
          {item.panelImage ? (
            <img
              src={item.panelImage}
              style={{
                width: 200,
                height: 200,
                objectFit: 'contain',
                marginTop: 4,
              }}
            />
          ) : (
            <MiniModel modelUrl={item.model} size={500} />
          )}
        </div>
      )}
    </div>
  )
}