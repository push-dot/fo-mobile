import { parse, type JsxAST } from 'react-native-svg'

const asts = new Map<string, JsxAST | null>()

export const astOf = (xml: string) => {
  let ast = asts.get(xml)
  if (ast === undefined) {
    ast = parse(xml)
    asts.set(xml, ast)
  }
  return ast
}
