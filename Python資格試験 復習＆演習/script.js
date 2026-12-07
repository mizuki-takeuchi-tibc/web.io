const reviewData = [
  {
    category: "basic",
    title: "変数と代入",
    text: "変数は値に名前をつけて扱うためのものです。Pythonでは型を明示しなくても代入できます。",
    code: `x = 10
name = "Taro"

print(x)
print(name)`,
    points: [
      "変数名は数字から始められない",
      "大文字と小文字は区別される",
      "代入は右辺の値を左辺の変数に入れるイメージ"
    ],
    mistakes: [
      "変数名にハイフンを使ってしまう",
      "文字列なのにクォートを書き忘れる",
      "代入と比較の = / == を混同する"
    ],
    miniQuestion: "`x = 5` のあとに `x = 10` と書いた場合、x の値はいくつになる？",
    point: "変数はあとから別の値を代入すると上書きされます。"
  },
  {
    category: "basic",
    title: "数値型",
    text: "Pythonでは整数は int、小数は float として扱われます。",
    code: `a = 10
b = 3.5

print(type(a))
print(type(b))`,
    points: [
      "整数は int",
      "小数は float",
      "割り算 / の結果は基本的に float"
    ],
    mistakes: [
      "`10 / 2` の結果を int だと思ってしまう",
      "`//` と `/` の違いを忘れる",
      "`%` をパーセント計算だと思ってしまう"
    ],
    miniQuestion: "`10 // 3` と `10 % 3` の結果はそれぞれ何？",
    point: "`//` は商、`%` は余りです。"
  },
  {
    category: "basic",
    title: "文字列",
    text: "文字列はシングルクォートまたはダブルクォートで囲みます。",
    code: `name = "Python"

print(name)
print(name[0])
print(name[1:4])`,
    points: [
      "文字列は str 型",
      "インデックスは 0 から始まる",
      "スライスでは終了位置を含まない"
    ],
    mistakes: [
      "文字列と数値を + で直接足そうとする",
      "インデックスの開始を 1 だと思う",
      "スライスの終了位置を含むと思ってしまう"
    ],
    miniQuestion: "`'Python'[0]` の結果は？",
    point: "文字列もリストのようにインデックスで取り出せます。"
  },
  {
    category: "basic",
    title: "型変換",
    text: "型変換を使うと、文字列を数値にしたり、数値を文字列にしたりできます。",
    code: `x = "10"
y = int(x)

print(y + 5)
print(str(y) + "円")`,
    points: [
      "`int()` は整数に変換する",
      "`float()` は小数に変換する",
      "`str()` は文字列に変換する"
    ],
    mistakes: [
      "`int('abc')` のように変換できない文字列を変換しようとする",
      "文字列と数値をそのまま連結しようとする"
    ],
    miniQuestion: "`str(10) + '5'` の結果は？",
    point: "型が違うと計算や連結の結果が変わります。"
  },
  {
    category: "basic",
    title: "真偽値",
    text: "条件式では True または False が使われます。空の値は False として扱われることがあります。",
    code: `print(bool(""))
print(bool("0"))
print(bool([]))
print(bool([0]))`,
    points: [
      "空文字は False",
      "0 は False",
      "空リストは False",
      "空でない文字列やリストは True"
    ],
    mistakes: [
      "`'0'` を False だと思ってしまう",
      "`[False]` を False だと思ってしまう",
      "空かどうかと中身の値を混同する"
    ],
    miniQuestion: "`bool('False')` の結果は True？ False？",
    point: "文字列は中身が何であっても、空でなければ True です。"
  },

  {
    category: "control",
    title: "if文",
    text: "if文は条件によって処理を分けるために使います。",
    code: `score = 80

if score >= 70:
    print("合格")
else:
    print("不合格")`,
    points: [
      "条件が True のとき if ブロックが実行される",
      "else は条件に当てはまらなかった場合に実行される",
      "インデントが重要"
    ],
    mistakes: [
      "`=` と `==` を間違える",
      "インデントをそろえない",
      "条件式の向きを逆にしてしまう"
    ],
    miniQuestion: "`score = 60` の場合、上のコードは何を表示する？",
    point: "if文では条件式の結果が True か False かを意識します。"
  },
  {
    category: "control",
    title: "elif",
    text: "elif は複数の条件を順番に判定したいときに使います。",
    code: `x = 10

if x > 5:
    print("A")
elif x > 8:
    print("B")
else:
    print("C")`,
    points: [
      "上から順番に判定される",
      "最初に True になったブロックだけ実行される",
      "一度実行されたら残りの elif や else は実行されない"
    ],
    mistakes: [
      "複数の条件が True なら全部実行されると思ってしまう",
      "条件の順番を意識しない",
      "if を複数書いた場合との違いを混同する"
    ],
    miniQuestion: "このコードで B は表示される？",
    point: "x > 8 も True ですが、先に x > 5 が True になるので B は表示されません。"
  },
  {
    category: "control",
    title: "for文とrange",
    text: "for文は繰り返し処理に使います。range は連続した数値を作るときによく使います。",
    code: `for i in range(1, 5):
    print(i)`,
    points: [
      "`range(5)` は 0, 1, 2, 3, 4",
      "`range(1, 5)` は 1, 2, 3, 4",
      "終了値は含まれない"
    ],
    mistakes: [
      "range の終了値を含むと思ってしまう",
      "range(5) が 1 から始まると思ってしまう",
      "ループ変数の値を追わずに答える"
    ],
    miniQuestion: "`range(2, 8, 2)` で出てくる値は？",
    point: "range は start, stop, step の順です。"
  },
  {
    category: "control",
    title: "break と continue",
    text: "break は繰り返しを終了し、continue はその回の処理をスキップします。",
    code: `for i in range(5):
    if i == 3:
        continue
    print(i)`,
    points: [
      "break はループそのものを抜ける",
      "continue は次の繰り返しに進む",
      "どちらも if と組み合わせて使われることが多い"
    ],
    mistakes: [
      "break と continue を逆に覚える",
      "continue の後ろの処理が実行されると思ってしまう",
      "ループの流れを頭で追わない"
    ],
    miniQuestion: "上のコードでは 3 は表示される？",
    point: "continue により i が 3 の回は print されません。"
  },
  {
    category: "control",
    title: "while文",
    text: "while文は条件が True の間、繰り返し処理を行います。",
    code: `count = 0

while count < 3:
    print(count)
    count += 1`,
    points: [
      "条件が True の間だけ繰り返す",
      "条件を変化させないと無限ループになる",
      "回数が決まっているなら for の方が使いやすいことが多い"
    ],
    mistakes: [
      "count += 1 を忘れて無限ループにする",
      "条件がいつ False になるか考えない",
      "while と if を混同する"
    ],
    miniQuestion: "このコードは何回 print する？",
    point: "count が 0, 1, 2 の3回表示されます。"
  },

  {
    category: "function",
    title: "関数の基本",
    text: "関数は処理をまとめて、必要なときに呼び出せるようにする仕組みです。",
    code: `def greet():
    print("Hello")

greet()`,
    points: [
      "`def` で関数を定義する",
      "関数名の後ろに `()` をつけて呼び出す",
      "定義しただけでは実行されない"
    ],
    mistakes: [
      "関数を定義しただけで実行されると思ってしまう",
      "呼び出し時の `()` を忘れる",
      "インデントを間違える"
    ],
    miniQuestion: "`greet` と `greet()` の違いは？",
    point: "`greet()` と書くことで関数が実行されます。"
  },
  {
    category: "function",
    title: "引数と戻り値",
    text: "引数は関数に渡す値、戻り値は関数から返ってくる値です。",
    code: `def add(a, b):
    return a + b

result = add(3, 5)
print(result)`,
    points: [
      "引数は関数に渡すデータ",
      "return は結果を返す",
      "return の後の処理は基本的に実行されない"
    ],
    mistakes: [
      "print と return を同じものだと思う",
      "return の値を変数に受け取らない",
      "引数の数を間違える"
    ],
    miniQuestion: "`add(2, 4)` の戻り値はいくつ？",
    point: "関数では return の有無を必ず確認しましょう。"
  },
  {
    category: "function",
    title: "デフォルト引数",
    text: "デフォルト引数を使うと、引数が省略されたときの値を決められます。",
    code: `def greet(name="Guest"):
    print("Hello", name)

greet()
greet("Taro")`,
    points: [
      "引数が省略されたときにデフォルト値が使われる",
      "デフォルト値は関数定義時に書く",
      "通常の引数より後ろに書く"
    ],
    mistakes: [
      "デフォルト引数を通常引数より前に置いてしまう",
      "省略時の値を勘違いする",
      "ミュータブルなデフォルト値を安易に使う"
    ],
    miniQuestion: "`greet()` の出力は？",
    point: "引数を省略すると name には Guest が入ります。"
  },

  {
    category: "data",
    title: "リスト",
    text: "リストは複数の値を順番に管理できるデータ構造です。",
    code: `nums = [10, 20, 30]

print(nums[0])

nums.append(40)
print(nums)`,
    points: [
      "リストは順番を持つ",
      "インデックスは 0 から始まる",
      "append で末尾に追加できる"
    ],
    mistakes: [
      "最初の要素を nums[1] だと思う",
      "append の戻り値を使おうとする",
      "リストの中身が変更されることを忘れる"
    ],
    miniQuestion: "`nums = [10, 20, 30]` のとき `nums[-1]` は？",
    point: "負のインデックスを使うと後ろから取り出せます。"
  },
  {
    category: "data",
    title: "スライス",
    text: "スライスはリストや文字列の一部を取り出す機能です。",
    code: `nums = [10, 20, 30, 40, 50]

print(nums[1:4])
print(nums[:3])
print(nums[2:])`,
    points: [
      "`[開始:終了]` の形で書く",
      "終了位置は含まれない",
      "開始や終了は省略できる"
    ],
    mistakes: [
      "終了位置を含めてしまう",
      "インデックスを1始まりで考える",
      "空になるスライスをエラーだと思う"
    ],
    miniQuestion: "`[10, 20, 30, 40][1:3]` の結果は？",
    point: "スライスは試験でもかなり出やすいです。"
  },
  {
    category: "data",
    title: "リストの参照",
    text: "リストを別の変数に代入すると、同じリストを参照します。",
    code: `a = [1, 2, 3]
b = a

b.append(4)

print(a)`,
    points: [
      "a と b は同じリストを指している",
      "片方から変更するともう片方にも影響がある",
      "コピーしたい場合は `copy()` やスライスを使う"
    ],
    mistakes: [
      "b は a のコピーだと思ってしまう",
      "ミュータブルとイミュータブルの違いを忘れる",
      "append 後の a の値を間違える"
    ],
    miniQuestion: "上のコードで print(a) の結果は？",
    point: "リストの参照はかなり重要です。"
  },
  {
    category: "data",
    title: "タプル",
    text: "タプルはリストに似ていますが、作成後に中身を変更できません。",
    code: `t = (1, 2, 3)

print(t[0])`,
    points: [
      "タプルは丸括弧で書くことが多い",
      "中身を変更できない",
      "複数の値をまとめるときに使う"
    ],
    mistakes: [
      "リストと同じように append できると思う",
      "要素1つのタプルの書き方を間違える",
      "変更不可であることを忘れる"
    ],
    miniQuestion: "`t = (1, 2, 3)` に対して `t[0] = 10` はできる？",
    point: "タプルはイミュータブルです。"
  },
  {
    category: "data",
    title: "辞書",
    text: "辞書はキーと値の組み合わせでデータを管理します。",
    code: `user = {
    "name": "Taro",
    "age": 20
}

print(user["name"])
print("age" in user)`,
    points: [
      "辞書は key と value の組み合わせ",
      "キーを使って値を取り出す",
      "`in` は基本的にキーの存在確認"
    ],
    mistakes: [
      "値に対して in が働くと思ってしまう",
      "存在しないキーを直接指定して KeyError になる",
      "リストのように順番で取り出そうとする"
    ],
    miniQuestion: "`'Taro' in user` は True？ False？",
    point: "辞書の in はキーを見る、という点が重要です。"
  },
  {
    category: "data",
    title: "集合 set",
    text: "set は重複しない値の集まりを扱うデータ構造です。",
    code: `s = {1, 2, 2, 3}

print(s)
print(len(s))`,
    points: [
      "重複した値は1つにまとめられる",
      "順番は保証されない",
      "集合演算ができる"
    ],
    mistakes: [
      "重複も数えると思ってしまう",
      "リストのように順番があると思う",
      "空の set を `{}` で作ろうとする"
    ],
    miniQuestion: "`len({1, 1, 2, 3})` の結果は？",
    point: "set は重複を取り除くときにも使えます。"
  },
  {
    category: "data",
    title: "sort と sorted",
    text: "sort は元のリストを並び替え、sorted は新しいリストを返します。",
    code: `x = [3, 1, 2]

y = sorted(x)

print(x)
print(y)`,
    points: [
      "`sorted()` は新しいリストを返す",
      "`list.sort()` は元のリストを変更する",
      "`sort()` の戻り値は None"
    ],
    mistakes: [
      "`sort()` の戻り値をリストだと思う",
      "`sorted()` で元のリストも変わると思う",
      "破壊的操作と非破壊的操作を混同する"
    ],
    miniQuestion: "`x.sort()` の戻り値は？",
    point: "sort と sorted の違いは頻出です。"
  },

  {
    category: "exception",
    title: "例外処理の基本",
    text: "try / except を使うと、エラーが起きたときの処理を書けます。",
    code: `try:
    x = int("abc")
except ValueError:
    print("変換できません")`,
    points: [
      "try の中でエラーが起きる可能性のある処理を書く",
      "except でエラー時の処理を書く",
      "例外の種類によって処理を分けられる"
    ],
    mistakes: [
      "何でも except で受ければいいと思ってしまう",
      "例外名を間違える",
      "try の範囲を広げすぎる"
    ],
    miniQuestion: "`int('abc')` で発生する例外は？",
    point: "文字列を数値に変換できない場合は ValueError です。"
  },
  {
    category: "exception",
    title: "finally",
    text: "finally は例外が発生してもしなくても最後に実行されます。",
    code: `try:
    print("A")
except:
    print("B")
finally:
    print("C")`,
    points: [
      "finally は最後に必ず実行される",
      "ファイルを閉じる処理などに使われる",
      "例外がなくても実行される"
    ],
    mistakes: [
      "例外が起きたときだけ finally が実行されると思う",
      "except と finally の役割を混同する"
    ],
    miniQuestion: "上のコードでは C は表示される？",
    point: "finally は例外の有無に関係なく実行されます。"
  },

  {
    category: "module",
    title: "import",
    text: "import を使うと、標準ライブラリや外部ライブラリを利用できます。",
    code: `import math

print(math.sqrt(16))`,
    points: [
      "`import モジュール名` で読み込む",
      "使うときは `モジュール名.関数名` と書く",
      "標準ライブラリは追加インストールなしで使える"
    ],
    mistakes: [
      "`math.sqrt()` を `sqrt()` と書いてしまう",
      "モジュール名を読み込まずに使う",
      "import の書き方を混同する"
    ],
    miniQuestion: "`import math` のあと、平方根を求める正しい書き方は？",
    point: "`import math` の場合は `math.sqrt()` と書きます。"
  },
  {
    category: "module",
    title: "from import",
    text: "from import を使うと、モジュール内の特定の関数だけを直接使えます。",
    code: `from math import sqrt

print(sqrt(16))`,
    points: [
      "`from モジュール import 名前` の形で書く",
      "読み込んだ名前を直接使える",
      "名前の衝突には注意が必要"
    ],
    mistakes: [
      "`from math import sqrt` のあとに `math.sqrt()` と書く",
      "どの名前を import したか忘れる",
      "import 文の違いを整理しない"
    ],
    miniQuestion: "`from math import sqrt` のあと、正しい呼び出し方は？",
    point: "from import では読み込んだ関数名を直接使えます。"
  },

  {
    category: "file",
    title: "ファイル操作",
    text: "ファイルを扱うときは open を使います。",
    code: `f = open("sample.txt", "r", encoding="utf-8")
text = f.read()
f.close()`,
    points: [
      "`r` は読み込みモード",
      "`w` は書き込みモード",
      "使い終わったら close する"
    ],
    mistakes: [
      "読み込みと書き込みのモードを間違える",
      "close を忘れる",
      "文字コードを意識しない"
    ],
    miniQuestion: "読み込みモードを表す文字は？",
    point: "読み込みは r、書き込みは w です。"
  },
  {
    category: "file",
    title: "with文",
    text: "with を使うと、ファイルを自動的に閉じることができます。",
    code: `with open("sample.txt", "r", encoding="utf-8") as f:
    text = f.read()

print(text)`,
    points: [
      "with ブロックを抜けると自動で close される",
      "ファイル操作では with がよく使われる",
      "閉じ忘れを防げる"
    ],
    mistakes: [
      "with を使っても close が必要だと思う",
      "as f の意味を理解していない",
      "インデントを間違える"
    ],
    miniQuestion: "`with open(...) as f:` を使う主なメリットは？",
    point: "ファイルの閉じ忘れを防げます。"
  },

  {
    category: "class",
    title: "クラスの基本",
    text: "クラスはデータと処理をまとめるための設計図です。",
    code: `class User:
    pass

u = User()
print(type(u))`,
    points: [
      "`class` でクラスを定義する",
      "クラスから作られたものをインスタンスという",
      "`User()` のようにしてインスタンスを作る"
    ],
    mistakes: [
      "クラスとインスタンスを混同する",
      "クラス定義だけで処理が動くと思う",
      "クラス名と変数名を混同する"
    ],
    miniQuestion: "`u = User()` の u はクラス？ インスタンス？",
    point: "u は User クラスから作られたインスタンスです。"
  },
  {
    category: "class",
    title: "__init__",
    text: "__init__ はインスタンス作成時に自動で呼ばれる特別なメソッドです。",
    code: `class User:
    def __init__(self, name):
        self.name = name

u = User("Taro")
print(u.name)`,
    points: [
      "インスタンス作成時に自動実行される",
      "初期値を設定するときによく使う",
      "`self.name` のようにインスタンスに値を持たせる"
    ],
    mistakes: [
      "`__init__` のアンダースコアを間違える",
      "self を書き忘れる",
      "引数の数を間違える"
    ],
    miniQuestion: "`User('Taro')` としたとき、name には何が入る？",
    point: "__init__ はクラス問題でかなり重要です。"
  },
  {
    category: "class",
    title: "self",
    text: "self はインスタンス自身を表すためによく使われる名前です。",
    code: `class Counter:
    def __init__(self):
        self.count = 0

    def up(self):
        self.count += 1

c = Counter()
c.up()
print(c.count)`,
    points: [
      "self はインスタンス自身を指す",
      "メソッドの第1引数に書く",
      "`self.名前` でインスタンスに値を持たせる"
    ],
    mistakes: [
      "self を予約語だと思う",
      "メソッドの第1引数に self を書き忘れる",
      "ローカル変数とインスタンス変数を混同する"
    ],
    miniQuestion: "上のコードで `print(c.count)` の結果は？",
    point: "self を理解するとクラス問題が解きやすくなります。"
  }
];

const questions = [
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `x = 5
y = "2"
print(str(x) + y)`,
    options: ["7", "52", "エラー", "25"],
    answer: 1,
    explanation: "str(x) により 5 は文字列 '5' になります。'5' + '2' なので '52' です。"
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print(2 ** 3 + 1)`,
    options: ["7", "8", "9", "16"],
    answer: 2,
    explanation: "2 ** 3 は 8 です。そこに 1 を足すので 9 です。"
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print(bool([]))
print(bool([False]))`,
    options: ["False / False", "False / True", "True / False", "True / True"],
    answer: 1,
    explanation: "空リストは False ですが、[False] は要素が入っているリストなので True です。"
  },
  {
    category: "basic",
    question: "次のうちエラーになるものはどれ？",
    code: "",
    options: [`"3" * 2`, `3 * "2"`, `"3" + "2"`, `"3" + 2`],
    answer: 3,
    explanation: "文字列と数値は + で直接結合できません。str(2) のように変換が必要です。"
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print(10 / 2)`,
    options: ["5", "5.0", "10", "エラー"],
    answer: 1,
    explanation: "Pythonの / は割り算で、結果は float になります。そのため 5.0 です。"
  },

  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `for i in range(1, 5):
    print(i, end="")`,
    options: ["1234", "12345", "01234", "2345"],
    answer: 0,
    explanation: "range(1, 5) は 1, 2, 3, 4 です。5 は含まれません。"
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `x = 10

if x > 5:
    print("A")
elif x > 8:
    print("B")
else:
    print("C")`,
    options: ["A", "B", "C", "AB"],
    answer: 0,
    explanation: "最初の条件 x > 5 が True なので A が表示され、elif は判定されません。"
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `total = 0

for i in range(5):
    if i == 3:
        continue
    total += i

print(total)`,
    options: ["7", "10", "6", "4"],
    answer: 0,
    explanation: "range(5) は 0, 1, 2, 3, 4 です。3 のとき continue されるので、0 + 1 + 2 + 4 = 7 です。"
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `count = 0

while count < 3:
    count += 1

print(count)`,
    options: ["0", "2", "3", "4"],
    answer: 2,
    explanation: "count が 0, 1, 2 の間ループし、最後に 3 になります。"
  },

  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `def add(a, b=10):
    return a + b

print(add(3))`,
    options: ["3", "10", "13", "エラー"],
    answer: 2,
    explanation: "b はデフォルト値 10 になります。3 + 10 で 13 です。"
  },
  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `def test():
    return "A"
    return "B"

print(test())`,
    options: ["A", "B", "AB", "None"],
    answer: 0,
    explanation: "最初の return が実行された時点で関数は終了します。"
  },
  {
    category: "function",
    question: "次のコードの説明として正しいものはどれ？",
    code: `def hello():
    print("Hello")

hello`,
    options: [
      "Hello と表示される",
      "関数オブジェクトを参照しているだけで、関数は実行されない",
      "必ずエラーになる",
      "hello という文字列が表示される"
    ],
    answer: 1,
    explanation: "関数を実行するには hello() のように丸括弧が必要です。hello だけでは関数オブジェクトを参照しているだけです。"
  },

  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [10, 20, 30, 40]
print(nums[1:3])`,
    options: ["[10, 20]", "[20, 30]", "[20, 30, 40]", "[30, 40]"],
    answer: 1,
    explanation: "インデックス1から3の直前までなので、[20, 30] です。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `a = [1, 2, 3]
b = a
b.append(4)
print(a)`,
    options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4]", "エラー"],
    answer: 1,
    explanation: "a と b は同じリストを参照しているため、b に追加すると a も変わったように見えます。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `x = [3, 1, 2]
y = sorted(x)
print(x)
print(y)`,
    options: [
      "[1, 2, 3] / [1, 2, 3]",
      "[3, 1, 2] / [1, 2, 3]",
      "[3, 1, 2] / None",
      "[1, 2, 3] / None"
    ],
    answer: 1,
    explanation: "sorted(x) は新しいリストを返します。元の x は変更されません。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `d = {"a": 1, "b": 2}
print("a" in d)
print(1 in d)`,
    options: ["True / True", "True / False", "False / True", "False / False"],
    answer: 1,
    explanation: "辞書に対する in はキーを調べます。'a' はキーですが、1 はキーではありません。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `s = {1, 2, 2, 3}
print(len(s))`,
    options: ["2", "3", "4", "エラー"],
    answer: 1,
    explanation: "set は重複を持たないため、{1, 2, 3} となり、長さは3です。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `t = (1, 2, 3)
t[0] = 10
print(t)`,
    options: ["(10, 2, 3)", "(1, 2, 3)", "None", "エラー"],
    answer: 3,
    explanation: "タプルはイミュータブルなので、作成後に要素を変更できません。"
  },

  {
    category: "exception",
    question: "次の出力として正しいものはどれ？",
    code: `try:
    x = int("abc")
except ValueError:
    print("A")
finally:
    print("B")`,
    options: ["A", "B", "A と B", "エラー"],
    answer: 2,
    explanation: "int('abc') で ValueError が発生し except が実行されます。その後 finally も実行されます。"
  },
  {
    category: "exception",
    question: "次のコードで発生する例外として正しいものはどれ？",
    code: `x = [1, 2, 3]
print(x[10])`,
    options: ["ValueError", "IndexError", "KeyError", "TypeError"],
    answer: 1,
    explanation: "存在しないインデックスにアクセスしているため IndexError です。"
  },
  {
    category: "exception",
    question: "次のコードで発生する例外として正しいものはどれ？",
    code: `d = {"a": 1}
print(d["b"])`,
    options: ["ValueError", "IndexError", "KeyError", "NameError"],
    answer: 2,
    explanation: "辞書に存在しないキーを直接指定しているため KeyError です。"
  },

  {
    category: "module",
    question: "次のコードの後、平方根を求める正しい書き方はどれ？",
    code: `import math`,
    options: ["sqrt(16)", "math.sqrt(16)", "math::sqrt(16)", "math->sqrt(16)"],
    answer: 1,
    explanation: "import math の場合は、math.sqrt(16) のようにモジュール名を付けて呼び出します。"
  },
  {
    category: "module",
    question: "次のコードの後、正しい呼び出し方はどれ？",
    code: `from math import sqrt`,
    options: ["sqrt(16)", "math.sqrt(16)", "math::sqrt(16)", "import.sqrt(16)"],
    answer: 0,
    explanation: "from math import sqrt の場合、sqrt を直接使えます。"
  },

  {
    category: "file",
    question: "`with open(...) as f:` を使う主な理由として正しいものはどれ？",
    code: "",
    options: [
      "ファイルを暗号化するため",
      "ファイルを自動的に閉じるため",
      "ファイルを削除するため",
      "ファイル名を変更するため"
    ],
    answer: 1,
    explanation: "with を使うと、ブロックを抜けたときにファイルが自動的に閉じられます。"
  },
  {
    category: "file",
    question: "ファイルを読み込みモードで開く指定として正しいものはどれ？",
    code: "",
    options: [`open("sample.txt", "r")`, `open("sample.txt", "w")`, `open("sample.txt", "x")`, `open("sample.txt", "delete")`],
    answer: 0,
    explanation: "読み込みモードは r です。w は書き込みモードです。"
  },

  {
    category: "class",
    question: "次の出力として正しいものはどれ？",
    code: `class User:
    def __init__(self, name):
        self.name = name

u = User("Taro")
print(u.name)`,
    options: ["User", "name", "Taro", "エラー"],
    answer: 2,
    explanation: "User('Taro') で name に 'Taro' が入り、u.name で取得できます。"
  },
  {
    category: "class",
    question: "self の説明として正しいものはどれ？",
    code: "",
    options: [
      "クラス名を表す予約語",
      "インスタンス自身を受け取るための引数",
      "必ず文字列を入れる変数",
      "Pythonでは使えない名前"
    ],
    answer: 1,
    explanation: "self はインスタンス自身を参照するためによく使われる引数名です。"
  },
  {
    category: "class",
    question: "次の出力として正しいものはどれ？",
    code: `class Counter:
    def __init__(self):
        self.count = 0

    def up(self):
        self.count += 1

c = Counter()
c.up()
print(c.count)`,
    options: ["0", "1", "2", "エラー"],
    answer: 1,
    explanation: "Counter() 作成時に count は 0 になり、c.up() で 1 増えるので 1 です。"
  }
];
questions.push(
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print(type("10"))`,
    options: ["<class 'int'>", "<class 'str'>", "<class 'float'>", "<class 'bool'>"],
    answer: 1,
    explanation: `"10" はクォートで囲まれているため文字列 str です。`
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print(10 // 3)
print(10 % 3)`,
    options: ["3 / 1", "3.333 / 1", "1 / 3", "4 / 0"],
    answer: 0,
    explanation: `// は商、% は余りです。10 // 3 は 3、10 % 3 は 1 です。`
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print("Python"[1])`,
    options: ["P", "y", "t", "エラー"],
    answer: 1,
    explanation: `インデックスは0から始まるため、"Python"[1] は "y" です。`
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print("Python"[1:4])`,
    options: ["Pyt", "yth", "ytho", "tho"],
    answer: 1,
    explanation: `スライス [1:4] はインデックス1から4の直前までなので "yth" です。`
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print(bool(0))
print(bool(1))`,
    options: ["False / True", "True / False", "False / False", "True / True"],
    answer: 0,
    explanation: `0 は False、0以外の数値は True と判定されます。`
  },
  {
    category: "basic",
    question: "次のうち、変数名として使えないものはどれ？",
    code: "",
    options: ["user_name", "_count", "2value", "total3"],
    answer: 2,
    explanation: `変数名は数字から始めることができません。`
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `x = "3"
print(x * 3)`,
    options: ["9", "333", "6", "エラー"],
    answer: 1,
    explanation: `文字列に整数を掛けると、その文字列が繰り返されます。`
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print(int("10") + 5)`,
    options: ["105", "15", "10", "エラー"],
    answer: 1,
    explanation: `int("10") によって文字列 "10" が整数 10 に変換されます。`
  },

  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `for i in range(3):
    print(i, end="-")`,
    options: ["1-2-3-", "0-1-2-", "0-1-2-3-", "3-"],
    answer: 1,
    explanation: `range(3) は 0, 1, 2 です。`
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `for i in range(2, 8, 2):
    print(i, end="")`,
    options: ["246", "2468", "0246", "28"],
    answer: 0,
    explanation: `range(2, 8, 2) は 2, 4, 6 です。8は含まれません。`
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `x = 5

if x < 3:
    print("A")
else:
    print("B")`,
    options: ["A", "B", "AB", "何も表示されない"],
    answer: 1,
    explanation: `x < 3 は False なので else の B が表示されます。`
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `x = 7

if x > 10:
    print("A")
elif x > 5:
    print("B")
else:
    print("C")`,
    options: ["A", "B", "C", "BC"],
    answer: 1,
    explanation: `x > 10 は False、x > 5 は True なので B が表示されます。`
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `for i in range(5):
    if i == 2:
        break
    print(i, end="")`,
    options: ["012", "01", "0134", "234"],
    answer: 1,
    explanation: `i が 2 になった時点で break によりループを抜けます。`
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `for i in range(4):
    if i % 2 == 0:
        continue
    print(i, end="")`,
    options: ["02", "13", "0123", "エラー"],
    answer: 1,
    explanation: `偶数のとき continue されるので、1 と 3 だけ表示されます。`
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `count = 1

while count <= 3:
    print(count, end="")
    count += 1`,
    options: ["012", "123", "1234", "何も表示されない"],
    answer: 1,
    explanation: `count が 1, 2, 3 の間表示されます。`
  },
  {
    category: "control",
    question: "次のコードについて正しい説明はどれ？",
    code: `if []:
    print("A")
else:
    print("B")`,
    options: ["Aが表示される", "Bが表示される", "エラーになる", "何も表示されない"],
    answer: 1,
    explanation: `空リストは False と判定されるため、else の B が表示されます。`
  },

  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `def double(x):
    return x * 2

print(double(4))`,
    options: ["2", "4", "8", "エラー"],
    answer: 2,
    explanation: `double(4) は 4 * 2 なので 8 です。`
  },
  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `def func():
    print("A")

print(func())`,
    options: ["A", "None", "A と None", "エラー"],
    answer: 2,
    explanation: `func() 内で A が表示されます。戻り値がない関数は None を返すため、その後 None も表示されます。`
  },
  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `def add(a, b):
    return a + b

print(add(2, 3))`,
    options: ["5", "23", "None", "エラー"],
    answer: 0,
    explanation: `2 + 3 なので 5 です。`
  },
  {
    category: "function",
    question: "次のコードで正しい説明はどれ？",
    code: `def sample(a, b=5):
    return a + b`,
    options: [
      "sample(3) はエラーになる",
      "sample(3) は 8 を返す",
      "sample() は 5 を返す",
      "b は必ず指定しなければならない"
    ],
    answer: 1,
    explanation: `b はデフォルト値 5 を持つため、sample(3) は 3 + 5 で 8 です。`
  },
  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `x = 10

def test():
    x = 5
    return x

print(test())
print(x)`,
    options: ["5 / 5", "10 / 10", "5 / 10", "10 / 5"],
    answer: 2,
    explanation: `関数内の x はローカル変数です。test() は5を返し、外側の x は10のままです。`
  },
  {
    category: "function",
    question: "return の説明として正しいものはどれ？",
    code: "",
    options: [
      "画面に文字を表示する命令",
      "関数の結果を返す命令",
      "繰り返しを終了する命令",
      "例外を処理する命令"
    ],
    answer: 1,
    explanation: `return は関数の処理結果を呼び出し元に返します。`
  },
  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `def f(x):
    if x > 0:
        return "plus"
    return "zero or minus"

print(f(-1))`,
    options: ["plus", "zero or minus", "None", "エラー"],
    answer: 1,
    explanation: `x が -1 なので x > 0 は False です。そのため次の return が実行されます。`
  },

  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [1, 2, 3]
nums.append(4)
print(nums)`,
    options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4, 1, 2, 3]", "None"],
    answer: 1,
    explanation: `append はリストの末尾に要素を追加します。`
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [1, 2, 3]
nums.extend([4, 5])
print(nums)`,
    options: ["[1, 2, 3, [4, 5]]", "[1, 2, 3, 4, 5]", "[4, 5]", "エラー"],
    answer: 1,
    explanation: `extend は渡したリストの要素を展開して追加します。`
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [1, 2, 3]
nums.append([4, 5])
print(nums)`,
    options: ["[1, 2, 3, 4, 5]", "[1, 2, 3, [4, 5]]", "[4, 5]", "エラー"],
    answer: 1,
    explanation: `append は渡した値を1つの要素として追加します。`
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [10, 20, 30]
print(nums[-1])`,
    options: ["10", "20", "30", "エラー"],
    answer: 2,
    explanation: `-1 は最後の要素を表すため 30 です。`
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [1, 2, 3]
print(len(nums))`,
    options: ["2", "3", "4", "エラー"],
    answer: 1,
    explanation: `len は要素数を返します。nums には3個の要素があります。`
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `x = [3, 1, 2]
result = x.sort()
print(result)`,
    options: ["[1, 2, 3]", "[3, 1, 2]", "None", "エラー"],
    answer: 2,
    explanation: `list.sort() は元のリストを変更し、戻り値は None です。`
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `d = {"name": "Taro", "age": 20}
print(d["age"])`,
    options: ["name", "age", "20", "Taro"],
    answer: 2,
    explanation: `キー "age" に対応する値は 20 です。`
  },
  {
    category: "data",
    question: "次のコードで発生する例外はどれ？",
    code: `d = {"a": 1}
print(d["b"])`,
    options: ["IndexError", "KeyError", "ValueError", "TypeError"],
    answer: 1,
    explanation: `存在しないキー "b" にアクセスしているため KeyError です。`
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `d = {"a": 1, "b": 2}
print(list(d.keys()))`,
    options: ["[1, 2]", "['a', 'b']", "['a': 1, 'b': 2]", "エラー"],
    answer: 1,
    explanation: `keys() は辞書のキーを返します。`
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `a = {1, 2, 3}
b = {3, 4, 5}
print(a & b)`,
    options: ["{1, 2, 3, 4, 5}", "{3}", "{1, 2}", "{4, 5}"],
    answer: 1,
    explanation: `& は集合の共通部分を求めます。共通しているのは 3 です。`
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `a = [1, 2, 3]
b = a.copy()
b.append(4)
print(a)`,
    options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4]", "エラー"],
    answer: 0,
    explanation: `copy() により別のリストが作られるため、b を変更しても a は変わりません。`
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `t = (10,)
print(type(t))`,
    options: ["<class 'int'>", "<class 'tuple'>", "<class 'list'>", "<class 'str'>"],
    answer: 1,
    explanation: `要素が1つのタプルはカンマが必要です。`
  },

  {
    category: "exception",
    question: "次のコードで発生する例外として正しいものはどれ？",
    code: `print(int("abc"))`,
    options: ["ValueError", "IndexError", "KeyError", "NameError"],
    answer: 0,
    explanation: `"abc" は整数に変換できないため ValueError です。`
  },
  {
    category: "exception",
    question: "次のコードで発生する例外として正しいものはどれ？",
    code: `print(x)`,
    options: ["NameError", "ValueError", "KeyError", "IndexError"],
    answer: 0,
    explanation: `定義されていない変数 x を使っているため NameError です。`
  },
  {
    category: "exception",
    question: "次の出力として正しいものはどれ？",
    code: `try:
    print("A")
except:
    print("B")
finally:
    print("C")`,
    options: ["A", "A と C", "B と C", "C"],
    answer: 1,
    explanation: `例外は発生しないので A が表示され、その後 finally の C も表示されます。`
  },
  {
    category: "exception",
    question: "次の出力として正しいものはどれ？",
    code: `try:
    print(10 / 0)
except ZeroDivisionError:
    print("zero")`,
    options: ["10", "0", "zero", "エラー"],
    answer: 2,
    explanation: `0で割ると ZeroDivisionError が発生し、except が実行されます。`
  },
  {
    category: "exception",
    question: "例外処理で、例外の有無に関係なく実行されるブロックはどれ？",
    code: "",
    options: ["try", "except", "finally", "return"],
    answer: 2,
    explanation: `finally は例外が発生してもしなくても実行されます。`
  },

  {
    category: "module",
    question: "次のコードの説明として正しいものはどれ？",
    code: `import random`,
    options: [
      "random モジュールを読み込む",
      "random という変数を作る",
      "random 関数を実行する",
      "必ずエラーになる"
    ],
    answer: 0,
    explanation: `import random は random モジュールを読み込む文です。`
  },
  {
    category: "module",
    question: "次のコードで正しい呼び出しはどれ？",
    code: `import math`,
    options: ["sqrt(9)", "math.sqrt(9)", "math->sqrt(9)", "math:sqrt(9)"],
    answer: 1,
    explanation: `import math の場合は math.sqrt(9) のように書きます。`
  },
  {
    category: "module",
    question: "次のコードで正しい説明はどれ？",
    code: `from math import pi`,
    options: [
      "pi を直接使える",
      "math.pi しか使えない",
      "pi は文字列になる",
      "必ずエラーになる"
    ],
    answer: 0,
    explanation: `from math import pi とすると pi を直接使えます。`
  },
  {
    category: "module",
    question: "次の出力として正しいものはどれ？",
    code: `from math import sqrt
print(sqrt(25))`,
    options: ["5.0", "25", "sqrt", "エラー"],
    answer: 0,
    explanation: `sqrt(25) は平方根を返すので 5.0 です。`
  },

  {
    category: "file",
    question: "ファイルを書き込みモードで開く指定として正しいものはどれ？",
    code: "",
    options: [`open("a.txt", "r")`, `open("a.txt", "w")`, `open("a.txt", "read")`, `open("a.txt", "close")`],
    answer: 1,
    explanation: `書き込みモードは "w" です。`
  },
  {
    category: "file",
    question: "ファイルを読み込むメソッドとして正しいものはどれ？",
    code: "",
    options: ["read()", "write()", "append()", "close()"],
    answer: 0,
    explanation: `read() はファイルの内容を読み込むメソッドです。`
  },
  {
    category: "file",
    question: "with文を使うメリットとして正しいものはどれ？",
    code: "",
    options: [
      "処理が必ず高速になる",
      "ファイルが自動的に閉じられる",
      "ファイル名が自動で変わる",
      "文字化けが必ずなくなる"
    ],
    answer: 1,
    explanation: `with を使うと、ブロックを抜けたときにファイルが自動的に閉じられます。`
  },

  {
    category: "class",
    question: "クラスから作られた実体を何という？",
    code: "",
    options: ["モジュール", "インスタンス", "リスト", "例外"],
    answer: 1,
    explanation: `クラスから作られた実体をインスタンスといいます。`
  },
  {
    category: "class",
    question: "次の出力として正しいものはどれ？",
    code: `class Dog:
    def bark(self):
        return "wan"

d = Dog()
print(d.bark())`,
    options: ["Dog", "bark", "wan", "エラー"],
    answer: 2,
    explanation: `d.bark() により bark メソッドが実行され、"wan" が返ります。`
  },
  {
    category: "class",
    question: "__init__ の説明として正しいものはどれ？",
    code: "",
    options: [
      "インスタンス作成時に自動で呼ばれる",
      "必ず手動で呼ばなければならない",
      "Pythonでは使えない",
      "例外処理専用の関数"
    ],
    answer: 0,
    explanation: `__init__ はインスタンス作成時に自動的に呼ばれる特別なメソッドです。`
  },
  {
    category: "class",
    question: "次の出力として正しいものはどれ？",
    code: `class Item:
    def __init__(self, price):
        self.price = price

item = Item(100)
print(item.price)`,
    options: ["Item", "price", "100", "エラー"],
    answer: 2,
    explanation: `Item(100) により self.price に 100 が入り、item.price で取得できます。`
  },
  {
    category: "class",
    question: "メソッドの第1引数としてよく使われる名前はどれ？",
    code: "",
    options: ["this", "self", "me", "class"],
    answer: 1,
    explanation: `Pythonでは、インスタンス自身を受け取る引数名として self がよく使われます。`
  }
);
questions.push(
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `x = 10
x = x + 5
print(x)`,
    options: ["10", "15", "5", "エラー"],
    answer: 1,
    explanation: "x = x + 5 により、もとの x の値 10 に 5 が加算され、15 になります。"
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print("abc" + "def")`,
    options: ["abcdef", "abc def", "abc+def", "エラー"],
    answer: 0,
    explanation: "文字列同士は + で連結できます。"
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print(len("Python"))`,
    options: ["5", "6", "7", "エラー"],
    answer: 1,
    explanation: "Python は6文字なので len(\"Python\") は 6 です。"
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print("Python".lower())`,
    options: ["PYTHON", "python", "Python", "エラー"],
    answer: 1,
    explanation: "lower() は文字列を小文字に変換します。"
  },
  {
    category: "basic",
    question: "次の出力として正しいものはどれ？",
    code: `print("python".upper())`,
    options: ["python", "Python", "PYTHON", "エラー"],
    answer: 2,
    explanation: "upper() は文字列を大文字に変換します。"
  },
  {
    category: "basic",
    question: "次のうち、True になるものはどれ？",
    code: "",
    options: ["bool(0)", "bool(\"\")", "bool([])", "bool(\" \")"],
    answer: 3,
    explanation: "空白1文字の文字列は空文字ではないため True です。"
  },

  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `for i in range(3, 0, -1):
    print(i, end="")`,
    options: ["321", "210", "123", "320"],
    answer: 0,
    explanation: "range(3, 0, -1) は 3, 2, 1 です。0 は含まれません。"
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `x = 0

if x:
    print("A")
else:
    print("B")`,
    options: ["A", "B", "AB", "何も表示されない"],
    answer: 1,
    explanation: "0 は False と判定されるため、else の B が表示されます。"
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `for i in range(1, 4):
    for j in range(1, 3):
        print(i + j, end="")`,
    options: ["234345", "2345", "123456", "233445"],
    answer: 0,
    explanation: "i=1 のとき 2,3、i=2 のとき 3,4、i=3 のとき 4,5 なので 234345 ではなく、実際は 233445 になります。"
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `for i in range(1, 4):
    for j in range(1, 3):
        print(i + j, end="")`,
    options: ["233445", "234345", "123456", "2345"],
    answer: 0,
    explanation: "i=1 で 2,3、i=2 で 3,4、i=3 で 4,5 なので、233445 です。"
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `n = 0

while n < 5:
    n += 1
    if n == 3:
        break

print(n)`,
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "n が 3 になった時点で break されるため、最後に 3 が表示されます。"
  },
  {
    category: "control",
    question: "次の出力として正しいものはどれ？",
    code: `for i in range(3):
    pass

print("end")`,
    options: ["何も表示されない", "end", "012end", "エラー"],
    answer: 1,
    explanation: "pass は何もしない文です。ループ後に print(\"end\") が実行されます。"
  },

  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `def calc(a, b):
    return a * b

print(calc(3, 4))`,
    options: ["7", "12", "34", "エラー"],
    answer: 1,
    explanation: "3 * 4 なので 12 です。"
  },
  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `def f(x):
    return x + 1

print(f(f(1)))`,
    options: ["1", "2", "3", "エラー"],
    answer: 2,
    explanation: "f(1) は 2、さらに f(2) は 3 です。"
  },
  {
    category: "function",
    question: "次のコードで正しい説明はどれ？",
    code: `def greet(name):
    print("Hello", name)

greet("Taro")`,
    options: [
      "Hello Taro と表示される",
      "Taro だけ表示される",
      "Hello だけ表示される",
      "エラーになる"
    ],
    answer: 0,
    explanation: "greet(\"Taro\") により name に Taro が入り、Hello Taro と表示されます。"
  },
  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `def f():
    return

print(f())`,
    options: ["0", "空文字", "None", "エラー"],
    answer: 2,
    explanation: "return の後に値がない場合、None が返ります。"
  },
  {
    category: "function",
    question: "次の出力として正しいものはどれ？",
    code: `def sample(x, y=2):
    return x ** y

print(sample(3))`,
    options: ["6", "9", "3", "エラー"],
    answer: 1,
    explanation: "y はデフォルト値 2 なので、3 ** 2 で 9 です。"
  },

  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [1, 2, 3, 4]
print(nums[::2])`,
    options: ["[1, 2]", "[1, 3]", "[2, 4]", "[3, 4]"],
    answer: 1,
    explanation: "[::2] は2つおきに取り出すため、[1, 3] です。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [1, 2, 3, 4]
print(nums[::-1])`,
    options: ["[1, 2, 3, 4]", "[4, 3, 2, 1]", "[2, 1, 4, 3]", "エラー"],
    answer: 1,
    explanation: "[::-1] は逆順のスライスです。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [1, 2, 3]
nums.insert(1, 10)
print(nums)`,
    options: ["[1, 10, 2, 3]", "[10, 1, 2, 3]", "[1, 2, 3, 10]", "エラー"],
    answer: 0,
    explanation: "insert(1, 10) はインデックス1の位置に 10 を挿入します。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [1, 2, 3]
x = nums.pop()
print(x)
print(nums)`,
    options: ["3 / [1, 2]", "1 / [2, 3]", "None / [1, 2]", "エラー"],
    answer: 0,
    explanation: "pop() は末尾の要素を取り出して削除します。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `nums = [1, 2, 3, 2]
nums.remove(2)
print(nums)`,
    options: ["[1, 3]", "[1, 3, 2]", "[1, 2, 3]", "エラー"],
    answer: 1,
    explanation: "remove(2) は最初に見つかった 2 だけを削除します。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `a = [1, 2]
b = [3, 4]
print(a + b)`,
    options: ["[1, 2, 3, 4]", "[4, 6]", "[1, 2][3, 4]", "エラー"],
    answer: 0,
    explanation: "リスト同士の + は連結です。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `print([0] * 3)`,
    options: ["[0, 0, 0]", "[3]", "[0, 3]", "エラー"],
    answer: 0,
    explanation: "リストに整数を掛けると、そのリストが繰り返されます。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `d = {"a": 1}
d["b"] = 2
print(d)`,
    options: [
      "{'a': 1}",
      "{'b': 2}",
      "{'a': 1, 'b': 2}",
      "エラー"
    ],
    answer: 2,
    explanation: "存在しないキーに代入すると、新しいキーと値の組み合わせが追加されます。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `d = {"a": 1, "b": 2}
print(d.get("c", 0))`,
    options: ["None", "0", "c", "エラー"],
    answer: 1,
    explanation: "get(\"c\", 0) はキー c がない場合にデフォルト値 0 を返します。"
  },
  {
    category: "data",
    question: "次の出力として正しいものはどれ？",
    code: `a = {1, 2, 3}
b = {3, 4, 5}
print(a | b)`,
    options: ["{3}", "{1, 2, 3, 4, 5}", "{1, 2}", "{4, 5}"],
    answer: 1,
    explanation: "| は集合の和集合を表します。"
  },

  {
    category: "exception",
    question: "次のコードで発生する例外として正しいものはどれ？",
    code: `print("10" + 5)`,
    options: ["ValueError", "TypeError", "IndexError", "KeyError"],
    answer: 1,
    explanation: "文字列と整数を + で直接足そうとしているため TypeError です。"
  },
  {
    category: "exception",
    question: "次のコードで発生する例外として正しいものはどれ？",
    code: `nums = [1, 2, 3]
nums.remove(10)`,
    options: ["ValueError", "IndexError", "KeyError", "NameError"],
    answer: 0,
    explanation: "リストに存在しない値を remove しようとすると ValueError です。"
  },
  {
    category: "exception",
    question: "次の出力として正しいものはどれ？",
    code: `try:
    print("A")
else:
    print("B")`,
    options: ["A", "A と B", "B", "エラー"],
    answer: 1,
    explanation: "try 内で例外が起きない場合、else ブロックも実行されます。"
  },
  {
    category: "exception",
    question: "try 文の else ブロックが実行される条件として正しいものはどれ？",
    code: "",
    options: [
      "例外が発生したとき",
      "例外が発生しなかったとき",
      "finally の後に必ず実行される",
      "return の直後に必ず実行される"
    ],
    answer: 1,
    explanation: "try 文の else は、try ブロックで例外が発生しなかった場合に実行されます。"
  },

  {
    category: "module",
    question: "次のコードで正しい説明はどれ？",
    code: `import math as m
print(m.sqrt(16))`,
    options: [
      "4.0 と表示される",
      "16 と表示される",
      "math と表示される",
      "エラーになる"
    ],
    answer: 0,
    explanation: "math を m という別名で読み込んでいるため、m.sqrt(16) は 4.0 です。"
  },
  {
    category: "module",
    question: "次のコードで正しい説明はどれ？",
    code: `from math import sqrt as s
print(s(9))`,
    options: ["3.0", "9", "sqrt", "エラー"],
    answer: 0,
    explanation: "sqrt を s という別名で読み込んでいるため、s(9) は 3.0 です。"
  },
  {
    category: "module",
    question: "標準ライブラリの説明として正しいものはどれ？",
    code: "",
    options: [
      "必ず pip install が必要なライブラリ",
      "Pythonに標準で付属しているライブラリ",
      "自分で作ったファイルだけを指す",
      "使うと必ずエラーになる機能"
    ],
    answer: 1,
    explanation: "標準ライブラリは Python に標準で付属しているライブラリです。"
  },

  {
    category: "file",
    question: "次のファイルモードのうち、追記モードはどれ？",
    code: "",
    options: ["r", "w", "a", "x"],
    answer: 2,
    explanation: "a は append、つまり追記モードです。"
  },
  {
    category: "file",
    question: "次のコードの説明として正しいものはどれ？",
    code: `with open("sample.txt", "w", encoding="utf-8") as f:
    f.write("Hello")`,
    options: [
      "ファイルを読み込む",
      "ファイルに Hello を書き込む",
      "ファイルを削除する",
      "必ずエラーになる"
    ],
    answer: 1,
    explanation: "w モードでファイルを開き、write() で Hello を書き込んでいます。"
  },
  {
    category: "file",
    question: "readlines() の説明として正しいものはどれ？",
    code: "",
    options: [
      "ファイル全体を1つの文字列として読む",
      "ファイルを1行ずつリストとして読む",
      "ファイルに文字列を書き込む",
      "ファイルを閉じる"
    ],
    answer: 1,
    explanation: "readlines() は各行を要素とするリストとして読み込みます。"
  },

  {
    category: "class",
    question: "次の出力として正しいものはどれ？",
    code: `class Person:
    def __init__(self, name):
        self.name = name

p1 = Person("A")
p2 = Person("B")

print(p1.name)
print(p2.name)`,
    options: ["A / A", "B / B", "A / B", "エラー"],
    answer: 2,
    explanation: "p1 と p2 は別々のインスタンスなので、それぞれ異なる name を持てます。"
  },
  {
    category: "class",
    question: "次の出力として正しいものはどれ？",
    code: `class Sample:
    value = 10

s = Sample()
print(s.value)`,
    options: ["10", "Sample", "value", "エラー"],
    answer: 0,
    explanation: "クラス変数 value に 10 が入っており、インスタンスから参照できます。"
  },
  {
    category: "class",
    question: "次のコードの説明として正しいものはどれ？",
    code: `class Book:
    def __init__(self, title):
        self.title = title

book = Book("Python")
print(book.title)`,
    options: [
      "Python と表示される",
      "Book と表示される",
      "title と表示される",
      "エラーになる"
    ],
    answer: 0,
    explanation: "Book(\"Python\") により self.title に Python が入り、book.title で取得できます。"
  }
);


const modeButtons = document.querySelectorAll(".mode-btn");

const reviewSection = document.getElementById("reviewSection");
const quizSection = document.getElementById("quizSection");
const mistakesSection = document.getElementById("mistakesSection");
const resultSection = document.getElementById("resultSection");

const reviewCategory = document.getElementById("reviewCategory");
const reviewList = document.getElementById("reviewList");

const quizCategory = document.getElementById("quizCategory");
const startQuizBtn = document.getElementById("startQuizBtn");
const quizBox = document.getElementById("quizBox");
const quizProgress = document.getElementById("quizProgress");

const scoreText = document.getElementById("scoreText");
const scoreMessage = document.getElementById("scoreMessage");
const retryBtn = document.getElementById("retryBtn");

const mistakesList = document.getElementById("mistakesList");
const clearMistakesBtn = document.getElementById("clearMistakesBtn");

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;

function getCategoryName(category) {
  const names = {
    basic: "基本文法・型",
    control: "条件分岐・繰り返し",
    function: "関数",
    data: "データ構造",
    exception: "例外処理",
    module: "モジュール",
    file: "ファイル操作",
    class: "クラス"
  };

  return names[category] || "その他";
}

function changeMode(mode) {
  modeButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });

  reviewSection.classList.add("hidden");
  quizSection.classList.add("hidden");
  mistakesSection.classList.add("hidden");
  resultSection.classList.add("hidden");

  if (mode === "review") {
    reviewSection.classList.remove("hidden");
    renderReview();
  }

  if (mode === "quiz") {
    quizSection.classList.remove("hidden");
  }

  if (mode === "mistakes") {
    mistakesSection.classList.remove("hidden");
    renderMistakes();
  }
}

function renderReview() {
  const selectedCategory = reviewCategory.value;

  const filteredData = selectedCategory === "all"
    ? reviewData
    : reviewData.filter(item => item.category === selectedCategory);

  if (filteredData.length === 0) {
    reviewList.innerHTML = `<p class="notice">この分野の復習データはまだありません。</p>`;
    return;
  }

  reviewList.innerHTML = filteredData.map(item => {
    return `
      <article class="review-item">
        <span class="review-meta">${escapeHtml(getCategoryName(item.category))}</span>
        <h3>${escapeHtml(item.title)}</h3>

        <p>${escapeHtml(item.text)}</p>

        ${item.code ? `<pre class="code"><code>${escapeHtml(item.code)}</code></pre>` : ""}

        ${item.points ? `
          <div class="review-block">
            <h4>重要ポイント</h4>
            <ul>
              ${item.points.map(point => `<li>${escapeHtml(point)}</li>`).join("")}
            </ul>
          </div>
        ` : ""}

        ${item.mistakes ? `
          <div class="review-block mistake-list">
            <h4>よくあるミス</h4>
            <ul>
              ${item.mistakes.map(mistake => `<li>${escapeHtml(mistake)}</li>`).join("")}
            </ul>
          </div>
        ` : ""}

        ${item.miniQuestion ? `
          <div class="review-block mini-question">
            <h4>確認問題</h4>
            <p>${escapeHtml(item.miniQuestion)}</p>
          </div>
        ` : ""}

        ${item.point ? `<p><strong>まとめ：</strong>${escapeHtml(item.point)}</p>` : ""}
      </article>
    `;
  }).join("");
}

function startQuiz() {
  const selectedCategory = quizCategory.value;

  currentQuestions = selectedCategory === "all"
    ? [...questions]
    : questions.filter(q => q.category === selectedCategory);

  currentQuestions = shuffleArray(currentQuestions);

  currentIndex = 0;
  score = 0;
  answered = false;

  resultSection.classList.add("hidden");

  if (currentQuestions.length === 0) {
    quizBox.innerHTML = `<p class="notice">この分野の問題はまだありません。</p>`;
    quizProgress.textContent = "0 / 0";
    return;
  }

  renderQuestion();
}

function renderQuestion() {
  answered = false;

  const q = currentQuestions[currentIndex];

  quizProgress.textContent = `${currentIndex + 1} / ${currentQuestions.length}`;

  quizBox.innerHTML = `
    <div class="question-title">Q${currentIndex + 1}. ${escapeHtml(q.question)}</div>
    <p><strong>分野：</strong>${escapeHtml(getCategoryName(q.category))}</p>
    ${q.code ? `<pre class="code"><code>${escapeHtml(q.code)}</code></pre>` : ""}
    <div class="options">
      ${q.options.map((option, index) => {
        return `<button class="option-btn" data-index="${index}">${escapeHtml(option)}</button>`;
      }).join("")}
    </div>
    <div id="answerArea"></div>
  `;

  const optionButtons = quizBox.querySelectorAll(".option-btn");
  optionButtons.forEach(button => {
    button.addEventListener("click", () => {
      selectAnswer(Number(button.dataset.index));
    });
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const q = currentQuestions[currentIndex];
  const optionButtons = quizBox.querySelectorAll(".option-btn");
  const answerArea = document.getElementById("answerArea");

  optionButtons.forEach((button, index) => {
    if (index === q.answer) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && selectedIndex !== q.answer) {
      button.classList.add("wrong");
    }

    button.disabled = true;
  });

  const isCorrect = selectedIndex === q.answer;

  if (isCorrect) {
    score++;
  } else {
    saveMistake(q, selectedIndex);
  }

  answerArea.innerHTML = `
    <div class="explanation">
      <p><strong>${isCorrect ? "正解！" : "不正解"}</strong></p>
      <p><strong>正解：</strong>${escapeHtml(q.options[q.answer])}</p>
      <p><strong>解説：</strong>${escapeHtml(q.explanation)}</p>
    </div>

    <div class="next-area">
      <button id="nextBtn">${currentIndex === currentQuestions.length - 1 ? "結果を見る" : "次の問題へ"}</button>
    </div>
  `;

  document.getElementById("nextBtn").addEventListener("click", nextQuestion);
}

function nextQuestion() {
  currentIndex++;

  if (currentIndex >= currentQuestions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

function showResult() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");

  const total = currentQuestions.length;
  const rate = Math.round((score / total) * 100);

  scoreText.textContent = `${score} / ${total} 問正解（${rate}%）`;

  if (rate >= 80) {
    scoreMessage.textContent = "かなり良いです。本番形式の模擬問題に進んでも大丈夫です。";
  } else if (rate >= 70) {
    scoreMessage.textContent = "合格ライン付近です。間違えた問題を復習して、80%以上を目指しましょう。";
  } else {
    scoreMessage.textContent = "まだ復習が必要です。間違い復習と分野別演習をもう一度やりましょう。";
  }
}

function saveMistake(question, selectedIndex) {
  const mistakes = getMistakes();

  const mistake = {
    id: Date.now(),
    category: question.category,
    question: question.question,
    code: question.code,
    options: question.options,
    answer: question.answer,
    selectedIndex: selectedIndex,
    explanation: question.explanation
  };

  mistakes.push(mistake);
  localStorage.setItem("pythonQuizMistakes", JSON.stringify(mistakes));
}

function getMistakes() {
  const data = localStorage.getItem("pythonQuizMistakes");
  return data ? JSON.parse(data) : [];
}

function renderMistakes() {
  const mistakes = getMistakes();

  if (mistakes.length === 0) {
    mistakesList.innerHTML = `<p class="notice">まだ間違えた問題はありません。</p>`;
    return;
  }

  mistakesList.innerHTML = mistakes.map((item, index) => {
    const selectedText = item.options[item.selectedIndex] ?? "不明";
    const answerText = item.options[item.answer] ?? "不明";

    return `
      <article class="mistake-item">
        <h3>間違い ${index + 1}</h3>
        <p><strong>分野：</strong>${escapeHtml(getCategoryName(item.category))}</p>
        <p><strong>問題：</strong>${escapeHtml(item.question)}</p>
        ${item.code ? `<pre class="code"><code>${escapeHtml(item.code)}</code></pre>` : ""}
        <p><strong>自分の答え：</strong>${escapeHtml(selectedText)}</p>
        <p><strong>正解：</strong>${escapeHtml(answerText)}</p>
        <p><strong>解説：</strong>${escapeHtml(item.explanation)}</p>
      </article>
    `;
  }).join("");
}

function clearMistakes() {
  if (!confirm("間違い履歴をすべて削除しますか？")) {
    return;
  }

  localStorage.removeItem("pythonQuizMistakes");
  renderMistakes();
}

function shuffleArray(array) {
  const copiedArray = [...array];

  for (let i = copiedArray.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [copiedArray[i], copiedArray[randomIndex]] = [copiedArray[randomIndex], copiedArray[i]];
  }

  return copiedArray;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

modeButtons.forEach(button => {
  button.addEventListener("click", () => {
    changeMode(button.dataset.mode);
  });
});

reviewCategory.addEventListener("change", renderReview);

startQuizBtn.addEventListener("click", startQuiz);

retryBtn.addEventListener("click", () => {
  resultSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  startQuiz();
});

clearMistakesBtn.addEventListener("click", clearMistakes);

renderReview();
