export default function SourceCard({ source }: any) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium">
            {source.name}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {source.type} document
          </p>
        </div>

        <div className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
          {source.status}
        </div>
      </div>
    </div>
  );
}