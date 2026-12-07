import { assetUrl } from '../data/portfolio.js';

export function ProjectPlate({ project, isEager }) {
  const { preview } = project;

  return (
    <img
      src={assetUrl(preview.src)}
      alt={preview.alt}
      width={preview.width}
      height={preview.height}
      className="xray-surface-img"
      loading={isEager ? 'eager' : 'lazy'}
      decoding={isEager ? 'sync' : 'async'}
      fetchPriority={isEager ? 'high' : undefined}
    />
  );
}
