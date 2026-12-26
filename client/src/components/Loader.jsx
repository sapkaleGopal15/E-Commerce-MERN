export default function Loader({ size = 'md' }) {
  const s = size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12';
  return (
    <div className="flex justify-center items-center">
      <div
        className={`${s} border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin`}
      />
    </div>
  );
}
