const imageCard = `  <div class="image-container" style="position: relative; overflow: hidden">
      <img
        src="${imageUrl}"
        alt="Generated image:${prompt}"
        style="
          width: 100%;
          height: 300px;
          object-fit: cover;
          border-radius: 8px 8px 0 0;
          transition: 0.3s ease;
        "
        onload="this.style.opacity = '1'"
        onerror="this.parentElement.innerHTML  = '<div class=\\'image-placeholder\\'>Image failed to load</div>'"
        loading="lazy"
      />
      <div
        class="image-overlay"
        style="
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        "
      >
        click To view Full size
      </div>
    </div>
    <div class="image-info">
      <div class="image-prompt">${prompt}</div>
      <div class="image-details">
        <span>${resoultion}</span>
        <span>${style}</span>
        <span>${quality}</span>
      </div>
      <div style="margin-top: 0.5rem; display: flex; gap: 0.5rem">
        <button
          onclick="downloadImage('${imageUrl}', '${prompt.substring(0,30)}')"
          style="
            flex: 1;
            padding: 0.5rem;
            background: #4a9eff;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.8rem;
          "
        >
          downloadImage
        </button>
        <button
          onclick="openImagemodal('${imageUrl}', '${prompt}')"
          style="
            flex: 1;
            padding: 0.5rem;
            background: #333;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.8rem;
          "
        >
          view Full Size
        </button>
      </div>
    </div>`