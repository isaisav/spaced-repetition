import { actionUpdateCard } from "@/app/lib/actions/card";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import StarterKit from "@tiptap/starter-kit";

export function CardTextArea({
  cardId,
  face,
  value,
  type,
  revealed,
  handleUpdateCardFaces,
}: {
  cardId: string;
  face: "front" | "back";
  value: unknown;
  type: "normal" | "review";
  revealed: boolean;
  handleUpdateCardFaces?: (
    card_id: string,
    face: "front" | "back",
    new_value: unknown,
  ) => void;
}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value as JSON,
    immediatelyRender: false,
    onBlur: async ({ editor }) => {
      const res = await actionUpdateCard(
        cardId,
        face,
        editor.getJSON() as unknown,
      );

      if (res && handleUpdateCardFaces) {
        handleUpdateCardFaces(cardId, face, editor.getJSON() as unknown);
      }
    },
  });

  const { isBold, isItalic, isStrikethrough } = useEditorState({
    editor: editor!,
    selector: (ctx) => ({
      isBold: ctx?.editor?.isActive("bold") ?? false,
      isItalic: ctx?.editor?.isActive("italic") ?? false,
      isStrikethrough: ctx?.editor?.isActive("strike") ?? false,
    }),
  });

  return (
    <div
      className={`${type === "review" && face === "back" && !revealed && "blur-sm cursor-pointer"} h-1/2 flex overflow-auto`}
    >
      <EditorContent editor={editor} className="w-full h-full outline-none " />
      {editor && (
        <BubbleMenu
          editor={editor}
          options={{ placement: "bottom", offset: 8, flip: true }}
        >
          <div className="bubble-menu">
            <button
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={isBold ? "is-active" : ""}
              type="button"
            >
              Bold
            </button>
            <button
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={isItalic ? "is-active" : ""}
              type="button"
            >
              Italic
            </button>
            <button
              onClick={() => editor.chain().focus().toggleStrike().run()}
              className={isStrikethrough ? "is-active" : ""}
              type="button"
            >
              Strike
            </button>
          </div>
        </BubbleMenu>
      )}
    </div>
  );
}
