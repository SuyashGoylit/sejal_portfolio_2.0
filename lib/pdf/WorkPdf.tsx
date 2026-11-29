import path from "node:path";
import type { ReactNode } from "react";
import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { List, ListItem, PhrasingContent, Root, RootContent } from "mdast";
import { site } from "@/lib/site";
import type { WorkMeta } from "@/lib/work.types";

/* Plain black text on a white page, so the download reads like a normal document. */
const COLORS = {
  page: "#ffffff",
  ink: "#000000", // all text, plus the badge, markers, links and quote border
  rule: "#d4d4d4", // light grey dividers
};

const fontDir = path.join(process.cwd(), "assets", "fonts");
const font = (file: string) => path.join(fontDir, file);

Font.register({
  family: "Newsreader",
  fonts: [
    { src: font("newsreader-latin-500-normal.woff"), fontWeight: 500 },
    { src: font("newsreader-latin-500-italic.woff"), fontWeight: 500, fontStyle: "italic" },
    { src: font("newsreader-latin-400-italic.woff"), fontWeight: 400, fontStyle: "italic" },
  ],
});

// Space Grotesk has no italic, so body emphasis borrows Newsreader's italic.
Font.register({
  family: "Body",
  fonts: [
    { src: font("space-grotesk-latin-400-normal.woff"), fontWeight: 400 },
    { src: font("space-grotesk-latin-600-normal.woff"), fontWeight: 600 },
    { src: font("newsreader-latin-400-italic.woff"), fontWeight: 400, fontStyle: "italic" },
    { src: font("newsreader-latin-500-italic.woff"), fontWeight: 600, fontStyle: "italic" },
  ],
});

// react-pdf hyphenates mid-word by default; keep words whole.
Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: {
    backgroundColor: COLORS.page,
    color: COLORS.ink,
    fontFamily: "Body",
    fontSize: 10.5,
    lineHeight: 1.6,
    paddingTop: 56,
    paddingBottom: 72,
    paddingHorizontal: 56,
  },
  header: {
    marginBottom: 28,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.rule,
  },
  eyebrow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  badge: {
    backgroundColor: COLORS.ink,
    color: COLORS.page,
    fontSize: 7.5,
    fontWeight: 600,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    paddingVertical: 3,
    paddingHorizontal: 7,
    marginRight: 10,
  },
  category: {
    color: COLORS.ink,
    fontSize: 8,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  title: {
    color: COLORS.ink,
    fontFamily: "Newsreader",
    fontStyle: "italic",
    fontWeight: 500,
    fontSize: 26,
    lineHeight: 1.2,
  },
  description: { color: COLORS.ink, fontSize: 10.5, marginTop: 10 },
  h2: {
    color: COLORS.ink,
    fontFamily: "Newsreader",
    fontWeight: 500,
    fontSize: 18,
    lineHeight: 1.3,
    marginTop: 22,
    marginBottom: 8,
  },
  h3: {
    color: COLORS.ink,
    fontFamily: "Newsreader",
    fontStyle: "italic",
    fontWeight: 500,
    fontSize: 13.5,
    lineHeight: 1.3,
    marginTop: 16,
    marginBottom: 6,
  },
  paragraph: { marginVertical: 5, textAlign: "justify" },
  strong: { color: COLORS.ink, fontWeight: 600 },
  em: { fontStyle: "italic" },
  link: { color: COLORS.ink, textDecoration: "underline" },
  list: { marginVertical: 5 },
  listItem: { flexDirection: "row", marginBottom: 3 },
  marker: { color: COLORS.ink, width: 16 },
  listItemBody: { flex: 1 },
  listItemText: { textAlign: "justify" },
  blockquote: {
    borderLeftWidth: 2,
    borderLeftColor: COLORS.ink,
    paddingLeft: 12,
    marginVertical: 10,
  },
  blockquoteText: {
    color: COLORS.ink,
    fontFamily: "Newsreader",
    fontStyle: "italic",
    fontSize: 12.5,
    lineHeight: 1.45,
  },
  hr: { borderTopWidth: 1, borderTopColor: COLORS.rule, marginVertical: 16 },
  original: { marginTop: 24, fontSize: 9.5 },
  footer: {
    position: "absolute",
    bottom: 32,
    left: 56,
    right: 56,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: COLORS.rule,
    paddingTop: 8,
    color: COLORS.ink,
    fontSize: 8,
  },
});

type Ctx = { quote: boolean };

function warnUnsupported(type: string) {
  console.warn(`[WorkPdf] unsupported markdown node "${type}" rendered as plain text`);
}

function plainText(node: RootContent | PhrasingContent): string {
  if ("value" in node && typeof node.value === "string") return node.value;
  if ("children" in node) return (node.children as RootContent[]).map(plainText).join("");
  return "";
}

function renderInline(nodes: PhrasingContent[]): ReactNode[] {
  return nodes.map((node, i) => {
    switch (node.type) {
      case "text":
        return node.value;
      case "break":
        return "\n";
      case "strong":
        return (
          <Text key={i} style={styles.strong}>
            {renderInline(node.children)}
          </Text>
        );
      case "emphasis":
        return (
          <Text key={i} style={styles.em}>
            {renderInline(node.children)}
          </Text>
        );
      case "link":
        return (
          <Link key={i} src={node.url} style={styles.link}>
            {renderInline(node.children)}
          </Link>
        );
      case "inlineCode":
        return node.value;
      default:
        warnUnsupported(node.type);
        return plainText(node);
    }
  });
}

function renderList(list: List, ctx: Ctx, key: number): ReactNode {
  const start = list.start ?? 1;
  return (
    <View key={key} style={styles.list}>
      {list.children.map((item: ListItem, i) => (
        // Keep a simple item on one page; items holding a nested list may split.
        <View
          key={i}
          style={styles.listItem}
          wrap={item.children.some((child) => child.type === "list")}
        >
          <Text style={styles.marker}>{list.ordered ? `${start + i}.` : "•"}</Text>
          <View style={styles.listItemBody}>
            {item.children.map((child, j) =>
              // Tight list items wrap text in a paragraph; drop its vertical margin.
              child.type === "paragraph" ? (
                <Text key={j} style={styles.listItemText}>
                  {renderInline(child.children)}
                </Text>
              ) : (
                renderBlock(child, ctx, j)
              ),
            )}
          </View>
        </View>
      ))}
    </View>
  );
}

function renderBlock(node: RootContent, ctx: Ctx, key: number): ReactNode {
  switch (node.type) {
    case "heading":
      // h1 and h2 share a style, as in components/mdx/MDXComponents.tsx.
      return (
        <Text key={key} style={node.depth <= 2 ? styles.h2 : styles.h3} minPresenceAhead={40}>
          {renderInline(node.children)}
        </Text>
      );
    case "paragraph":
      return (
        <Text key={key} style={ctx.quote ? styles.blockquoteText : styles.paragraph}>
          {renderInline(node.children)}
        </Text>
      );
    case "list":
      return renderList(node, ctx, key);
    case "blockquote":
      return (
        <View key={key} style={styles.blockquote} wrap={false}>
          {node.children.map((child, i) => renderBlock(child, { quote: true }, i))}
        </View>
      );
    case "thematicBreak":
      return <View key={key} style={styles.hr} />;
    default:
      warnUnsupported(node.type);
      return (
        <Text key={key} style={styles.paragraph}>
          {plainText(node)}
        </Text>
      );
  }
}

export default function WorkPdf({ meta, tree }: { meta: WorkMeta; tree: Root }) {
  return (
    <Document
      title={meta.title}
      author={site.name}
      subject={meta.description}
      creator={site.name}
      producer={site.name}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.eyebrow}>
            <Text style={styles.badge}>{meta.type}</Text>
            <Text style={styles.category}>{meta.category}</Text>
          </View>
          <Text style={styles.title}>{meta.title}</Text>
          <Text style={styles.description}>{meta.description}</Text>
        </View>

        {tree.children.map((node, i) => renderBlock(node, { quote: false }, i))}

        {meta.externalUrl && (
          <Text style={styles.original}>
            Original:{" "}
            <Link src={meta.externalUrl} style={styles.link}>
              {meta.externalUrl}
            </Link>
          </Text>
        )}

        <View style={styles.footer} fixed>
          <Text>
            {site.name} · {site.role}
          </Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}
