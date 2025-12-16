# Налаштування

**Шрифт**

```
'Cascadia Code', 'Fira Code', Consolas, 'Courier New', monospace
```

**Розширення**

- Auto Close Tag
- Auto Complete Tag
- Auto Rename Tag
- Ayu
- Code Runner
- Color Highlight
- colorize
- CSS Peek
- eCSStractor for VSCode
- ES7 React/Redux/GraphQL/React-Native snippets (with semi-colons)
- ES7 React/Redux/Styled-components snippets
- ESLint
- Eva Theme
- Git History
- GitLens — Git supercharged
- Highlight Matching Tag
- HTML CSS Support
- Icon Fonts
- Image preview
- Import Cost
- indent-rainbow
- JavaScript (ES6) code snippets
- Live Server
- Lorem ipsum
- Material Icon Theme
- Noctis
- npm Intellisense
- Nunjucks
- Nunjucks Snippets
- Nunjucks Template
- Path Autocomplete
- Prettier - Code formatter
- pug
- Rainbow Brackets
- React Hooks Snippets
- React Hooks Snippets
- Sublime Text Keymap and Settings Importer
- Trailing Spaces
- vscode-faker
- vscode-styled-components
- Warm Light Theme
- Warm Night
- Winter is Coming Theme
- Wrap It

**Сніпети**

```js
// nunjucks.json
{
	// Place your snippets for nunjucks here. Each snippet is defined under a snippet name and has a prefix, body and 
	// description. The prefix is what is used to trigger the snippet and the body will be expanded and inserted. Possible variables are:
	// $1, $2 for tab stops, $0 for the final cursor position, and ${1:label}, ${2:another} for placeholders. Placeholders with the 
	// same ids are connected.
	// Example:
	// "Print to console": {
	// 	"prefix": "log",
	// 	"body": [
	// 		"console.log('$1');",
	// 		"$2"
	// 	],
	// 	"description": "Log output to console"
	// }
	"Create block i Nunjucks": {
		"prefix": "blk",
		"body": [
			"{% macro main(data) %}",
  		"  <!-- .$1 START -->",
  		"  <div class=\"$1\">",
			"    $2",
			"  </div>",
			"  <!-- .$1 END -->",
			"{% endmacro %}"
		],
		"description": "Create block i Nunjucks"
	}
}
```

```js
// scss.json

{
	// Place your snippets for scss here. Each snippet is defined under a snippet name and has a prefix, body and 
	// description. The prefix is what is used to trigger the snippet and the body will be expanded and inserted. Possible variables are:
	// $1, $2 for tab stops, $0 for the final cursor position, and ${1:label}, ${2:another} for placeholders. Placeholders with the 
	// same ids are connected.
	// Example:
	// "Print to console": {
	// 	"prefix": "log",
	// 	"body": [
	// 		"console.log('$1');",
	// 		"$2"
	// 	],
	// 	"description": "Log output to console"
	// }
	"Create styles for block": {
		"prefix": "blk",
		"body": [
			"/* .$1 */",
			"//@media (min-width: \\$xs) { /* .$1 \\$xs */ }",
			"//@media (min-width: \\$sm) { /* .$1 \\$sm */ }",
			"//@media (min-width: \\$md) { /* .$1 \\$md */ }",
			"//@media (min-width: \\$lg) { /* .$1 \\$lg */ }",
			"//@media (min-width: \\$xl) { /* .$1 \\$xl */ }",
			"//@media (min-width: \\$xxl) { /* .$1 \\$xxl */ }",
			"",
			".$1 {",
			"}"
		],
		"description": "Create styles for block"
	},
	"@media (min-width: ...)": {
		"prefix": "min",
		"body": "@media (min-width: ${1:breakpoint}) {${2:styles}}",
		"description": "@media (min-width: ...)"
	},
	"@media (max-width: ...)": {
		"prefix": "max",
		"body": "@media (max-width: ${1:breakpoint}) {${2:styles}}",
		"description": "@media (max-width: ...)"
	},
	"@media (min-width: ...) and (max-width: ...)": {
		"prefix": "minmax",
		"body": "@media (min-width: ${1:breakpoint_min}) and (max-width: ${2:breakpoint_max}) {${3:styles}}",
		"description": "@media (min-width: ...) and (max-width: ...)"
	}
}
```

**Windows**

- VisiPics
- ClipGrab
- Image Comparer
- Duplicate Video Search
- AnyDesk
- Movavy Video Converter
- Pixso