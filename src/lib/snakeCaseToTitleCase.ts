
export function snakeCaseToTitleCase(snakeCaseString: string): string {

    return snakeCaseString
        .toLocaleLowerCase()
        .replace(/_/g, " ")
        .replace(/\b\w/g, (match) => match.toUpperCase());

}