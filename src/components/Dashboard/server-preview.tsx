
export default function ServerPreview({ qualifiedName }: { qualifiedName: string[] }) {
    return (
        <div>{qualifiedName.join("/")}</div>
    )
}
