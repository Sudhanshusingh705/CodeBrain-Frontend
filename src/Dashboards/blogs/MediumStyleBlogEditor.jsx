import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  memo,
  useMemo,
} from "react";
import {
  FiBold,
  FiItalic,
  FiUnderline,
  FiLink,
  FiImage,
  FiCode,
  FiType,
  FiEye,
  FiSave,
  FiX,
  FiPlus,
  FiCopy,
  FiCheck,
  FiUpload,
  FiCamera,
} from "react-icons/fi";
import ContentEditable from "react-contenteditable";

// --- Helper Components (Defined Outside Main Component) ---

const FloatingToolbar = memo(({ top, left, onFormat, onLink, onMouseDown }) => (
  <div
    className="absolute z-20 flex items-center gap-1 p-1 bg-gray-900 text-white rounded-lg shadow-lg"
    style={{ top, left }}
    onMouseDown={onMouseDown} // Prevents editor from losing focus
  >
    <button
      onClick={() => onFormat("bold")}
      className="p-2 hover:bg-gray-700 rounded"
    >
      <FiBold size={16} />
    </button>
    <button
      onClick={() => onFormat("italic")}
      className="p-2 hover:bg-gray-700 rounded"
    >
      <FiItalic size={16} />
    </button>
    <button
      onClick={() => onFormat("underline")}
      className="p-2 hover:bg-gray-700 rounded"
    >
      <FiUnderline size={16} />
    </button>
    <div className="w-px h-6 bg-gray-600 mx-1" />
    <button onClick={onLink} className="p-2 hover:bg-gray-700 rounded">
      <FiLink size={16} />
    </button>
  </div>
));

const AddBlockMenu = memo(({ onSelect, closeMenu }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeMenu();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [closeMenu]);

  return (
    <div
      ref={menuRef}
      className="absolute z-20 bg-white dark:bg-gray-800 shadow-lg rounded-md border border-gray-200 dark:border-gray-700 p-1 mt-1"
    >
      <button
        onClick={() => onSelect("paragraph")}
        className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
      >
        <FiPlus size={16} /> New Line
      </button>
      <button
        onClick={() => onSelect("heading")}
        className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
      >
        <FiType size={16} /> Heading
      </button>
      <button
        onClick={() => onSelect("image")}
        className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
      >
        <FiImage size={16} /> Image
      </button>
      <button
        onClick={() => onSelect("code")}
        className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
      >
        <FiCode size={16} /> Code
      </button>
    </div>
  );
});

// FIX: Corrected Block component with working Backspace and Delete
const Block = memo(
  ({ block, index, onUpdate, onDelete, onAdd, onMenuToggle }) => {
    const contentRef = useRef(null);
    const [copied, setCopied] = useState(false);

    const getPlaceholder = (type) => {
      if (type === "heading") return "Heading";
      return "Tell your story...";
    };

    const handleContentChange = (e) => {
      onUpdate(block.id, { content: e.target.value });
    };

    const handleCopyCode = async () => {
      try {
        await navigator.clipboard.writeText(block.content || "");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy code:", err);
      }
    };

    // FIX: Improved key handling for better user experience
    const handleKeyDown = (e) => {
      const content = e.target.innerHTML || "";
      const selection = window.getSelection();
      const cursorAtStart = selection.anchorOffset === 0;
      const cursorAtEnd = selection.anchorOffset === content.length;

      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();

        // If in the middle of text, split the content
        if (!cursorAtEnd && content.trim() !== "") {
          const beforeCursor = content.substring(0, selection.anchorOffset);
          const afterCursor = content.substring(selection.anchorOffset);

          // Update current block with content before cursor
          onUpdate(block.id, { content: beforeCursor });

          // Create new block with content after cursor
          onAdd(index + 1, "paragraph", afterCursor);
        } else {
          // Just add a new paragraph below
          onAdd(index + 1, "paragraph");
        }
      } else if (
        e.key === "Backspace" &&
        cursorAtStart &&
        content.trim() === ""
      ) {
        // Only delete empty blocks when cursor is at start
        e.preventDefault();
        if (onDelete) {
          onDelete(block.id, index);
        }
      }
    };

    // Focus management for new blocks
    useEffect(() => {
      if (block._shouldFocus && contentRef.current) {
        contentRef.current.focus();
        onUpdate(block.id, { _shouldFocus: false });
      }
    }, [block._shouldFocus, onUpdate, block.id]);

    return (
      <div className="relative group flex items-start gap-3 mb-4">
        <div className="w-8 flex-shrink-0 relative">
          <button
            onClick={() => onMenuToggle(index + 1)}
            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-opacity opacity-0 group-hover:opacity-100"
          >
            <FiPlus />
          </button>
        </div>

        <div className="flex-1">
          {block.type === "image" ? (
            <div>
              <div
                onClick={() =>
                  onUpdate(block.id, { _action: "openDesktopImageModal" })
                }
                className="w-full bg-gray-100 dark:bg-gray-800 rounded-lg min-h-[100px] flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
              >
                {block.src ? (
                  <div className="relative group w-full">
                    <img
                      src={block.src}
                      alt={block.alt || ""}
                      className="w-full h-auto rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 rounded-lg flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg">
                        <FiImage size={20} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-gray-500 text-center p-8">
                    <FiImage size={32} className="mx-auto mb-3" />
                    <span className="block mb-2">Click to add an image</span>
                    <span className="text-sm text-gray-400">
                      Upload from desktop or paste URL
                    </span>
                  </div>
                )}
              </div>
              {block.caption && (
                <input
                  type="text"
                  value={block.caption}
                  onChange={(e) =>
                    onUpdate(block.id, { caption: e.target.value })
                  }
                  className="w-full mt-2 text-sm text-gray-600 dark:text-gray-400 text-center bg-transparent border-none outline-none"
                  placeholder="Add a caption..."
                />
              )}
            </div>
          ) : block.type === "code" ? (
            <div className="relative code-block-container">
              <textarea
                ref={contentRef}
                value={block.content}
                onChange={(e) =>
                  onUpdate(block.id, { content: e.target.value })
                }
                onKeyDown={(e) => {
                  // Handle Tab key for indentation
                  if (e.key === "Tab") {
                    e.preventDefault();
                    const start = e.target.selectionStart;
                    const end = e.target.selectionEnd;
                    const value = e.target.value;
                    const newValue =
                      value.substring(0, start) + "    " + value.substring(end);
                    onUpdate(block.id, { content: newValue });
                    // Set cursor position after the tab
                    setTimeout(() => {
                      e.target.selectionStart = e.target.selectionEnd =
                        start + 4;
                    }, 0);
                    return;
                  }

                  // Handle Enter key in code blocks
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const start = e.target.selectionStart;
                    const value = e.target.value;
                    const lines = value.substring(0, start).split("\n");
                    const currentLine = lines[lines.length - 1];
                    const indent = currentLine.match(/^\s*/)[0];
                    const newValue =
                      value.substring(0, start) +
                      "\n" +
                      indent +
                      value.substring(start);
                    onUpdate(block.id, { content: newValue });
                    setTimeout(() => {
                      e.target.selectionStart = e.target.selectionEnd =
                        start + 1 + indent.length;
                    }, 0);
                    return;
                  }

                  // Allow normal backspace for code blocks
                  const cursorAtStart = e.target.selectionStart === 0;
                  if (
                    e.key === "Backspace" &&
                    cursorAtStart &&
                    block.content.trim() === "" &&
                    onDelete
                  ) {
                    e.preventDefault();
                    onDelete(block.id, index);
                  }
                }}
                placeholder="// Write your code here...
// Supports multiple lines
// Use Tab for indentation
// Press Enter for new lines with auto-indent"
                className="w-full outline-none resize-none"
                style={{
                  minHeight: "120px",
                  maxHeight: "500px",
                  fontSize: "14px",
                }}
                onInput={(e) => {
                  // Auto-resize based on content
                  e.target.style.height = "auto";
                  e.target.style.height =
                    Math.min(e.target.scrollHeight, 500) + "px";
                }}
                spellCheck={false}
              />

              {/* Line numbers */}
              <div className="line-numbers">
                {(block.content || " ").split("\n").map((_, index) => (
                  <div key={index}>{index + 1}</div>
                ))}
              </div>

              {/* Language selector and copy button */}
              <div className="absolute top-2 right-2 flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className="p-1 bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white rounded text-xs transition-colors flex items-center gap-1"
                  title="Copy code"
                >
                  {copied ? <FiCheck size={12} /> : <FiCopy size={12} />}
                  {copied ? "Copied!" : "Copy"}
                </button>
                <select
                  value={block.language || "javascript"}
                  onChange={(e) =>
                    onUpdate(block.id, { language: e.target.value })
                  }
                  className="text-xs bg-gray-800 dark:bg-gray-700 text-gray-300 border border-gray-600 rounded px-2 py-1 outline-none"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                  <option value="html">HTML</option>
                  <option value="css">CSS</option>
                  <option value="sql">SQL</option>
                  <option value="bash">Bash</option>
                  <option value="json">JSON</option>
                  <option value="xml">XML</option>
                  <option value="typescript">TypeScript</option>
                  <option value="php">PHP</option>
                  <option value="ruby">Ruby</option>
                  <option value="go">Go</option>
                  <option value="rust">Rust</option>
                  <option value="swift">Swift</option>
                  <option value="kotlin">Kotlin</option>
                  <option value="dart">Dart</option>
                  <option value="yaml">YAML</option>
                  <option value="markdown">Markdown</option>
                  <option value="plaintext">Plain Text</option>
                </select>
              </div>

              {/* Code info */}
              <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <FiCode size={12} />
                  {block.language || "javascript"}
                </span>
                <span>
                  {(block.content || "").split("\n").length} lines •{" "}
                  {(block.content || "").length} characters
                </span>
              </div>
            </div>
          ) : (
            <ContentEditable
              innerRef={contentRef}
              tagName={block.type === "heading" ? "h2" : "p"}
              html={block.content}
              onChange={handleContentChange}
              onKeyDown={handleKeyDown}
              className={`w-full outline-none border-2 border-transparent focus:border-blue-500 transition-colors rounded px-2 py-1 ${
                block.type === "heading"
                  ? "text-3xl font-bold text-gray-900 dark:text-white"
                  : "text-lg leading-relaxed text-gray-800 dark:text-gray-200"
              }`}
              data-placeholder={getPlaceholder(block.type)}
            />
          )}
        </div>
        {/* Delete button - only show when there are multiple blocks */}
        {onDelete && (
          <button
            onClick={() => onDelete(block.id, index)}
            className="w-8 h-8 flex items-center justify-center text-red-400 hover:text-red-600 rounded-full hover:bg-red-100 dark:hover:bg-red-900 transition-opacity opacity-0 group-hover:opacity-100"
          >
            <FiX size={16} />
          </button>
        )}
      </div>
    );
  }
);

// --- Main Editor Component ---

const MediumStyleBlogEditor = ({
  isOpen,
  onClose,
  onSave,
  initialData = null,
  mode = "create",
}) => {
  const [content, setContent] = useState({
    title: initialData?.title || "",
    subtitle: initialData?.subtitle || "",
    coverImage: initialData?.coverImage || "",
    tags: initialData?.tags || [],
    blocks: initialData?.blocks || [
      { id: Date.now(), type: "paragraph", content: "" },
    ],
  });

  const [showImageModal, setShowImageModal] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [showDesktopImageModal, setShowDesktopImageModal] = useState(false);
  const [showThumbnailModal, setShowThumbnailModal] = useState(false);
  const [imageModalTarget, setImageModalTarget] = useState(null);
  const [addBlockMenu, setAddBlockMenu] = useState({ show: false, index: 0 });
  const [floatingToolbar, setFloatingToolbar] = useState({
    show: false,
    top: 0,
    left: 0,
  });

  const editorRef = useRef(null);
  const savedSelection = useRef(null);
  const fileInputRef = useRef(null);
  const thumbnailInputRef = useRef(null);

  // Update content when initialData changes or when switching between create/edit modes
  useEffect(() => {
    if (mode === "create" && !initialData) {
      // Reset to empty state for new blog creation
      setContent({
        title: "",
        subtitle: "",
        coverImage: "",
        tags: [],
        blocks: [{ id: Date.now(), type: "paragraph", content: "" }],
      });
    } else if (mode === "edit" && initialData) {
      // Load existing blog data for editing
      setContent({
        title: initialData.title || "",
        subtitle: initialData.subtitle || "",
        coverImage: initialData.coverImage || "",
        tags: initialData.tags || [],
        blocks: initialData.blocks || [
          { id: Date.now(), type: "paragraph", content: "" },
        ],
      });
    }
  }, [initialData, mode, isOpen]);

  // Floating toolbar logic
  useEffect(() => {
    const handleMouseUp = () => {
      if (!editorRef.current) return;
      const selection = window.getSelection();
      if (
        !selection ||
        selection.isCollapsed ||
        !editorRef.current.contains(selection.anchorNode)
      ) {
        setFloatingToolbar((prev) => ({ ...prev, show: false }));
        return;
      }
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      const editorRect = editorRef.current.getBoundingClientRect();
      setFloatingToolbar({
        show: true,
        top: rect.top - editorRect.top - 50,
        left: rect.left - editorRect.left + rect.width / 2 - 100,
      });
    };
    document.addEventListener("mouseup", handleMouseUp);
    return () => document.removeEventListener("mouseup", handleMouseUp);
  }, []);

  const updateBlock = useCallback((blockId, updates) => {
    if (updates._action === "openImageModal") {
      setImageModalTarget(blockId);
      setShowImageModal(true);
      return;
    }
    if (updates._action === "openDesktopImageModal") {
      setImageModalTarget(blockId);
      setShowDesktopImageModal(true);
      return;
    }
    setContent((prev) => ({
      ...prev,
      blocks: prev.blocks.map((block) =>
        block.id === blockId ? { ...block, ...updates } : block
      ),
    }));
  }, []);

  // FIX: Improved addBlock function with content parameter and focus management
  const addBlock = (atIndex, type, content = "") => {
    const newBlock = {
      id: Date.now(),
      type,
      content,
      _shouldFocus: true, // Flag to focus the new block
    };
    setContent((prev) => {
      const newBlocks = [...prev.blocks];
      newBlocks.splice(atIndex, 0, newBlock);
      return { ...prev, blocks: newBlocks };
    });
    setAddBlockMenu({ show: false, index: 0 });
  };

  // FIX: Improved deleteBlock with focus management
  const deleteBlock = (blockId, deletedIndex) => {
    setContent((prev) => {
      // Prevent deleting the very last block
      if (prev.blocks.length <= 1) return prev;

      const newBlocks = prev.blocks.filter((block) => block.id !== blockId);

      // Focus the previous block after deletion
      if (deletedIndex > 0 && newBlocks[deletedIndex - 1]) {
        newBlocks[deletedIndex - 1] = {
          ...newBlocks[deletedIndex - 1],
          _shouldFocus: true,
        };
      }

      return { ...prev, blocks: newBlocks };
    });
  };

  const handleMenuToggle = useCallback((index) => {
    setAddBlockMenu((prev) => ({
      show: prev.index !== index || !prev.show,
      index,
    }));
  }, []);

  const handleFormat = (command) => document.execCommand(command, false, null);

  const handleLink = () => {
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      savedSelection.current = selection.getRangeAt(0);
      setShowLinkModal(true);
    }
  };

  const applyLink = () => {
    const url = document.getElementById("linkUrl")?.value;
    if (url && savedSelection.current) {
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(savedSelection.current);
      document.execCommand("createLink", false, url);
    }
    setShowLinkModal(false);
    savedSelection.current = null;
  };

  const handleImageSave = () => {
    const url = document.getElementById("imageUrl")?.value;
    if (!url || !imageModalTarget) return;
    updateBlock(imageModalTarget, { src: url, alt: "" });
    setShowImageModal(false);
    setImageModalTarget(null);
  };

  // Handle desktop image upload
  const handleDesktopImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (imageModalTarget) {
          updateBlock(imageModalTarget, {
            src: e.target.result,
            alt: file.name,
          });
        }
        setShowDesktopImageModal(false);
        setImageModalTarget(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle thumbnail upload
  const handleThumbnailUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setContent((prev) => ({ ...prev, coverImage: e.target.result }));
        setShowThumbnailModal(false);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      {/* Add CSS for placeholders and styling */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          [data-placeholder]:empty:before {
            content: attr(data-placeholder);
            color: #9ca3af;
            pointer-events: none;
            position: absolute;
          }
          .code-block-container {
            position: relative;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', 'Consolas', 'source-code-pro', monospace;
            background: #1a1a1a;
            border-radius: 8px;
            overflow: hidden;
            border: 2px solid transparent;
            transition: border-color 0.2s;
          }
          .code-block-container:focus-within {
            border-color: #3b82f6;
          }
          .code-block-container textarea {
            padding: 16px 16px 16px 70px !important;
            margin: 0 !important;
            background: transparent !important;
            color: #10b981 !important;
            border: none !important;
            outline: none !important;
            font-family: inherit !important;
            font-size: 14px !important;
            line-height: 1.5 !important;
            tab-size: 4;
            white-space: pre;
            overflow-wrap: normal;
            overflow-x: auto;
            resize: none;
            width: 100% !important;
            box-sizing: border-box;
          }
          .line-numbers {
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 60px;
            padding: 16px 8px;
            background: #0f0f0f;
            color: #6b7280;
            font-family: inherit;
            font-size: 14px;
            line-height: 1.5;
            text-align: right;
            user-select: none;
            pointer-events: none;
            border-right: 1px solid #374151;
            overflow: hidden;
            z-index: 1;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
          }
          .code-stats {
            background: #1a1a1a;
            border-top: 1px solid #374151;
            padding: 8px 16px;
            font-size: 12px;
            color: #9ca3af;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .dark .code-block-container {
            background: #0f172a;
          }
          .dark .code-block-container textarea {
            color: #22c55e !important;
          }
          .dark .line-numbers {
            background: #020617;
            border-right-color: #1e293b;
          }
          .dark .code-stats {
            background: #0f172a;
            border-top-color: #1e293b;
          }
        `,
        }}
      />
      <div className="bg-white dark:bg-gray-900 rounded-lg w-full max-w-6xl h-[95vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {mode === "create" ? "Write a new story" : "Edit story"}
          </h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onSave(content)}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <FiSave size={16} />
              {mode === "create" ? "Publish" : "Update"}
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <FiX size={24} />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Editor */}
          <div className="flex-1 overflow-y-auto relative" ref={editorRef}>
            {floatingToolbar.show && (
              <FloatingToolbar
                {...floatingToolbar}
                onFormat={handleFormat}
                onLink={handleLink}
                onMouseDown={(e) => e.preventDefault()}
              />
            )}
            <div className="max-w-3xl mx-auto p-8 lg:p-12">
              <ContentEditable
                tagName="h1"
                html={content.title}
                onChange={(e) =>
                  setContent((prev) => ({ ...prev, title: e.target.value }))
                }
                className="w-full text-4xl lg:text-5xl font-bold outline-none mb-4 text-gray-900 dark:text-white"
                data-placeholder="Title"
              />
              <div className="space-y-4">
                {content.blocks.map((block, index) => (
                  <div key={block.id}>
                    <Block
                      block={block}
                      index={index}
                      onUpdate={updateBlock}
                      onDelete={content.blocks.length > 1 ? deleteBlock : null} // Pass onDelete only if it's not the last block
                      onAdd={addBlock}
                      onMenuToggle={handleMenuToggle}
                    />
                    {addBlockMenu.show && addBlockMenu.index === index + 1 && (
                      <div className="ml-11">
                        <AddBlockMenu
                          onSelect={(type) => addBlock(index + 1, type)}
                          closeMenu={() =>
                            setAddBlockMenu({ show: false, index: 0 })
                          }
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Sidebar */}
          <div className="w-80 border-l border-gray-200 dark:border-gray-700 p-6 overflow-y-auto space-y-6">
            {/* Thumbnail */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Thumbnail Image
              </label>
              <div className="relative">
                {content.coverImage ? (
                  <div className="relative group">
                    <img
                      src={content.coverImage}
                      alt="Thumbnail"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 rounded-lg flex items-center justify-center">
                      <button
                        onClick={() => setShowThumbnailModal(true)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg mr-2"
                      >
                        <FiCamera size={16} />
                      </button>
                      <button
                        onClick={() =>
                          setContent((prev) => ({ ...prev, coverImage: "" }))
                        }
                        className="opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 text-white p-2 rounded-full shadow-lg"
                      >
                        <FiX size={16} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowThumbnailModal(true)}
                    className="w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
                  >
                    <div className="text-center">
                      <FiImage
                        size={24}
                        className="mx-auto mb-2 text-gray-400"
                      />
                      <span className="text-sm text-gray-500 dark:text-gray-400 block">
                        Upload thumbnail
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        Recommended: 1200x630px
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Subtitle
              </label>
              <input
                type="text"
                value={content.subtitle}
                onChange={(e) =>
                  setContent((prev) => ({ ...prev, subtitle: e.target.value }))
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Add a subtitle..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tags
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {content.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                  >
                    {tag}
                    <button
                      onClick={() =>
                        setContent((prev) => ({
                          ...prev,
                          tags: prev.tags.filter((t) => t !== tag),
                        }))
                      }
                    >
                      <FiX size={12} />
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const newTag = e.target.value.trim();
                    if (newTag && !content.tags.includes(newTag)) {
                      setContent((prev) => ({
                        ...prev,
                        tags: [...prev.tags, newTag],
                      }));
                      e.target.value = "";
                    }
                  }
                }}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Add a tag..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hidden file inputs */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleDesktopImageUpload}
        accept="image/*"
        className="hidden"
      />
      <input
        type="file"
        ref={thumbnailInputRef}
        onChange={handleThumbnailUpload}
        accept="image/*"
        className="hidden"
      />

      {/* Modals */}
      {showDesktopImageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[60] p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Add Image
              </h3>
              <button
                onClick={() => {
                  setShowDesktopImageModal(false);
                  setImageModalTarget(null);
                }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-3 p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
              >
                <FiUpload size={20} className="text-gray-500" />
                <span className="text-gray-700 dark:text-gray-300">
                  Upload from computer
                </span>
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-600" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">
                    or
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Image URL
                </label>
                <input
                  type="text"
                  id="desktopImageUrl"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowDesktopImageModal(false);
                  setImageModalTarget(null);
                }}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const url = document.getElementById("desktopImageUrl")?.value;
                  if (url && imageModalTarget) {
                    updateBlock(imageModalTarget, { src: url, alt: "" });
                    setShowDesktopImageModal(false);
                    setImageModalTarget(null);
                  }
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Add Image
              </button>
            </div>
          </div>
        </div>
      )}

      {showThumbnailModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[60] p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Upload Thumbnail
              </h3>
              <button
                onClick={() => setShowThumbnailModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => thumbnailInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-3 p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
              >
                <FiUpload size={20} className="text-gray-500" />
                <span className="text-gray-700 dark:text-gray-300">
                  Upload thumbnail image
                </span>
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-600" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">
                    or
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Thumbnail URL
                </label>
                <input
                  type="text"
                  id="thumbnailUrl"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="https://example.com/thumbnail.jpg"
                />
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                Recommended size: 1200x630px for best social media sharing
              </p>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowThumbnailModal(false)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const url = document.getElementById("thumbnailUrl")?.value;
                  if (url) {
                    setContent((prev) => ({ ...prev, coverImage: url }));
                    setShowThumbnailModal(false);
                  }
                }}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Set Thumbnail
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[60]">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Add Image URL</h3>
            <input
              type="text"
              id="imageUrl"
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="https://..."
            />
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowImageModal(false)}
                className="px-4 py-2 text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleImageSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
      {showLinkModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[60]">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Add Link</h3>
            <input
              type="text"
              id="linkUrl"
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="https://example.com"
            />
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowLinkModal(false)}
                className="px-4 py-2 text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={applyLink}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediumStyleBlogEditor;
