// =============================================================================
// 题库数据文件（以后出新题或更新踩坑笔记，只需要更新这里再 push 到 GitHub 即可！）
// =============================================================================
window.PROBLEMS = [
  {
    id: "p01-contains-duplicate",
    num: "01",
    title: "存在重复元素（LeetCode 217）",
    topic: "哈希表",
    difficulty: "简单",
    batch: "练习 01",
    status: "reviewed", // "reviewed"（考过的题） | "new"（新出的题）
    dateAdded: "2026-11-26",
    description: "给你一个整数列表 nums，如果任意数字出现至少两次返回 True，全部互不相同返回 False。",
    example: "输入：nums = [1, 2, 3, 1]  ->  输出：True\n输入：nums = [1, 2, 3, 4]  ->  输出：False",
    hint: "用 set(nums) 一键去重，比较去重前后长度是否相等；或者边遍历边用 seen = set() 记录，遇到已在 seen 里的数直接返回 True。",
    pitfalls: [
      "空集合必须写 set()，千万别写成 {}（{} 是空字典）。",
      "if 条件: return True else: return False 可以直接简写成一行：return len(set(nums)) != len(nums)。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starter: `def contains_duplicate(nums: list[int]) -> bool:
    # 在这里写你的代码
    pass
`,
    code: `def contains_duplicate(nums: list[int]) -> bool:
    # 写法 1：利用 set 自动去重，比较长度（最简洁）
    return len(set(nums)) != len(nums)

# 写法 2：提前退出（数据量大时更省时间）
def contains_duplicate_v2(nums: list[int]) -> bool:
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False`,
    testCode: `
def run_tests(ns):
    if "contains_duplicate" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 contains_duplicate(nums)", "actual": "未找到函数", "error": "请不要修改函数名 contains_duplicate"}]
    fn = ns["contains_duplicate"]
    cases = [
        ([1, 2, 3, 1], True),
        ([1, 2, 3, 4], False),
        ([], False),
        ([5, 5], True),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p02-two-sum",
    num: "02",
    title: "两数之和（LeetCode 1）",
    topic: "哈希表",
    difficulty: "简单",
    batch: "练习 01",
    status: "reviewed",
    dateAdded: "2026-11-26",
    description: "给你整数列表 nums 和目标值 target，找出相加等于 target 的两个数，返回它们的下标（假设一定有唯一解）。",
    example: "输入：nums = [2, 7, 11, 15], target = 9  ->  输出：[0, 1]\n输入：nums = [3, 3], target = 6          ->  输出：[0, 1]",
    hint: "用字典 numdict = {} 存「见过的数字 -> 下标」。边用 enumerate(nums) 遍历，边查 target - num 在不在字典里。",
    pitfalls: [
      "查不到的时候一定要记得把当前数字存进字典：numdict[num] = i，否则字典永远是空的。",
      "必须「先查后存」，不能先把所有数存完再查，否则像 nums = [3, 3], target = 6 会自己匹配到自己。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starter: `def two_sum(nums: list[int], target: int) -> list[int]:
    # 在这里写你的代码
    pass
`,
    code: `def two_sum(nums: list[int], target: int) -> list[int]:
    numdict = {}
    for i, num in enumerate(nums):
        if target - num in numdict:
            return [numdict[target - num], i]
        numdict[num] = i`,
    testCode: `
def run_tests(ns):
    if "two_sum" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 two_sum(nums, target)", "actual": "未找到函数", "error": "请不要修改函数名 two_sum"}]
    fn = ns["two_sum"]
    cases = [
        ([2, 7, 11, 15], 9, [0, 1]),
        ([3, 2, 4], 6, [1, 2]),
        ([3, 3], 6, [0, 1]),
    ]
    results = []
    for idx, (raw, target, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy(), target)
            ok = isinstance(got, list) and sorted(got) == exp
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}, target = {target}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}, target = {target}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p03-group-by-length",
    num: "03",
    title: "按长度把单词分组",
    topic: "哈希表",
    difficulty: "简单",
    batch: "练习 01",
    status: "reviewed",
    dateAdded: "2026-11-26",
    description: "给你一个单词列表 words，把长度相同的单词放到同一个列表里，返回字典 {长度: [单词列表]}。",
    example: '输入：["cat", "dog", "apple", "hi"]\n输出：{3: ["cat", "dog"], 5: ["apple"], 2: ["hi"]}',
    hint: "用 defaultdict(list) 自动为新 key 创建空列表 []，遍历每个 word，往 result[len(word)].append(word) 追加即可。",
    pitfalls: [
      "千万别写 len = len(word)！变量名 len 会覆盖 Python 内置函数 len()，直接报 UnboundLocalError，要改叫 length。",
      "看清题目要求返回整个字典（return result）还是只要分组列表（list(result.values())）。",
      "用不到下标 i 时，直接写 for word in words: 比 enumerate 更清爽。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starter: `from collections import defaultdict

def group_by_length(words: list[str]) -> dict[int, list[str]]:
    # 在这里写你的代码
    pass
`,
    code: `from collections import defaultdict

def group_by_length(words: list[str]) -> dict[int, list[str]]:
    result = defaultdict(list)
    for word in words:
        length = len(word)
        result[length].append(word)
    return result`,
    testCode: `
def run_tests(ns):
    if "group_by_length" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 group_by_length(words)", "actual": "未找到函数", "error": "请不要修改函数名 group_by_length"}]
    fn = ns["group_by_length"]
    cases = [
        (["cat", "dog", "apple", "hi"], {3: ["cat", "dog"], 5: ["apple"], 2: ["hi"]}),
        ([], {}),
        (["a", "b", "cd"], {1: ["a", "b"], 2: ["cd"]}),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            ok = isinstance(got, dict) and dict(got) == exp
            shown = dict(got) if isinstance(got, dict) else got
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"words = {raw}", "expected": repr(exp), "actual": repr(shown), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"words = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p04-bubble-sort",
    num: "04",
    title: "手写冒泡排序",
    topic: "排序",
    difficulty: "简单",
    batch: "练习 02",
    status: "reviewed",
    dateAdded: "2026-11-30",
    description: "手写冒泡排序，将整数列表 nums 从小到大原地排序并返回。",
    example: "输入：[5, 1, 4, 2, 8]  ->  输出：[1, 2, 4, 5, 8]",
    hint: "外层 i 控轮数 range(n - 1)；内层 j 从 0 到 n - 1 - i 两两比较相邻元素，左边大就交换。每轮用 swap 标记，整轮没交换就提前 break。",
    pitfalls: [
      "外层不要加 reversed()！i 从 0 往上增，len(nums) - i - 1 才会每轮逐渐缩短。",
      "swap = False 必须放在外层循环开头（内层 for j 之前），记录「这一整轮有没有换过」。",
      "if not swap: break 必须缩进到和 for j 对齐（放在内层循环外面），否则第一次没交换就提前跳出了！"
    ],
    timeComplexity: "O(n²)（已有序时 O(n)）",
    spaceComplexity: "O(1)",
    starter: `def bubble_sort(nums: list[int]) -> list[int]:
    # 在这里写你的代码
    pass
`,
    code: `def bubble_sort(nums: list[int]) -> list[int]:
    n = len(nums)
    for i in range(n - 1):
        swap = False
        for j in range(n - 1 - i):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swap = True
        if not swap:
            break
    return nums`,
    testCode: `
def run_tests(ns):
    if "bubble_sort" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 bubble_sort(nums)", "actual": "未找到函数", "error": "请不要修改函数名 bubble_sort"}]
    fn = ns["bubble_sort"]
    cases = [
        ([5, 1, 4, 2, 8], [1, 2, 4, 5, 8]),
        ([3, 2, 1], [1, 2, 3]),
        ([1], [1]),
        ([], []),
        ([2, 2, 1, 1], [1, 1, 2, 2]),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            nums = raw.copy()
            res = fn(nums)
            got = nums if res is None else res
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p05-move-zeroes",
    num: "05",
    title: "移动零（LeetCode 283）",
    topic: "双指针",
    difficulty: "简单",
    batch: "练习 02",
    status: "reviewed",
    dateAdded: "2026-11-30",
    description: "原地修改 nums，把所有 0 移到末尾，同时保持非零元素的相对顺序（不需要返回值）。",
    example: "输入：nums = [0, 1, 0, 3, 12]  ->  原地变为：[1, 3, 12, 0, 0]",
    hint: "快慢双指针：slow 指向「下一个非零数该放的下标」，fast 从头扫到尾。遇到 nums[fast] != 0 就交换 nums[slow] 和 nums[fast]，然后 slow += 1。",
    pitfalls: [
      "双指针第一铁律：slow = 0 存的是下标（位置），绝对不是元素的值 nums[0]！",
      "LeetCode 原题要求原地修改，不需要 return。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def move_zeroes(nums: list[int]) -> None:
    # 原地修改 nums，不需要返回值
    pass
`,
    code: `def move_zeroes(nums: list[int]) -> None:
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            nums[fast], nums[slow] = nums[slow], nums[fast]
            slow += 1`,
    testCode: `
def run_tests(ns):
    if "move_zeroes" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 move_zeroes(nums)", "actual": "未找到函数", "error": "请不要修改函数名 move_zeroes"}]
    fn = ns["move_zeroes"]
    cases = [
        ([0, 1, 0, 3, 12], [1, 3, 12, 0, 0]),
        ([0], [0]),
        ([1, 2, 3], [1, 2, 3]),
        ([0, 0, 1], [1, 0, 0]),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            nums = raw.copy()
            fn(nums)
            ok = (nums == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(nums), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p06-string-compression",
    num: "06",
    title: "压缩字符串（LeetCode 443）",
    topic: "双指针",
    difficulty: "中等",
    batch: "练习 02",
    status: "reviewed",
    dateAdded: "2026-11-30",
    description: "原地压缩字符数组 chars：连续相同字符压缩成「字符 + 次数」（次数为 1 不写数字，次数 >= 10 拆成单个字符），返回压缩后的新长度。",
    example: '输入：["a", "a", "b", "b"]           ->  前 4 位变为 ["a", "2", "b", "2"]，返回 4\n输入：["a"]                          ->  前 1 位变为 ["a"]，返回 1\n输入：["a", "b" x 12]                ->  前 4 位变为 ["a", "b", "1", "2"]，返回 4',
    hint: "读写双指针（fast 读、slow 写）：外层 while fast < len(chars)，内层 while 滑完连续相同字符算出 count = fast - start。先无条件写字母并 slow += 1；若 count > 1 再逐位写入 str(count)。",
    pitfalls: [
      "不管 count 是 1 还是 > 1，都要先无条件执行 chars[slow] = ch 和 slow += 1，千万别把写字母放进 else 里！",
      "每次往 chars[slow] 写完一个字符，都要立刻 slow += 1。",
      "次数 >= 10 时不能直接塞两位数字符串，必须 for digit in str(count): 逐位写入。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def compress(chars: list[str]) -> int:
    # 原地修改 chars 并返回新长度
    pass
`,
    code: `def compress(chars: list[str]) -> int:
    fast, slow = 0, 0
    while fast < len(chars):
        start = fast
        ch = chars[fast]
        while fast < len(chars) and chars[fast] == ch:
            fast += 1
        count = fast - start

        # 1. 无条件先写入字符本身
        chars[slow] = ch
        slow += 1

        # 2. 次数 > 1 时，逐位写入数字字符
        if count > 1:
            for digit in str(count):
                chars[slow] = digit
                slow += 1
    return slow`,
    testCode: `
def run_tests(ns):
    if "compress" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 compress(chars)", "actual": "未找到函数", "error": "请不要修改函数名 compress"}]
    fn = ns["compress"]
    cases = [
        (["a", "a", "b", "b"], 4, ["a", "2", "b", "2"]),
        (["a"], 1, ["a"]),
        (["a"] + ["b"] * 12, 4, ["a", "b", "1", "2"]),
        (["a", "a", "b", "b", "c", "c", "c"], 6, ["a", "2", "b", "2", "c", "3"]),
    ]
    results = []
    for idx, (raw, exp_len, exp_prefix) in enumerate(cases, 1):
        try:
            chars = raw.copy()
            got_len = fn(chars)
            got_prefix = chars[:got_len] if isinstance(got_len, int) else None
            ok = (got_len == exp_len and got_prefix == exp_prefix)
            results.append({
                "name": f"用例 {idx}",
                "passed": ok,
                "input": f"chars = {raw}",
                "expected": f"长度 {exp_len}, 前缀 {exp_prefix}",
                "actual": f"长度 {got_len}, 前缀 {got_prefix}",
                "error": None
            })
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"chars = {raw}", "expected": f"长度 {exp_len}, 前缀 {exp_prefix}", "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p07-valid-parentheses",
    num: "07",
    title: "有效的括号（LeetCode 20）",
    topic: "栈",
    difficulty: "简单",
    batch: "练习 03",
    status: "reviewed",
    dateAdded: "2026-11-30",
    description: "给定一个只包括 '('、')'、'{'、'}'、'['、']' 的字符串 s，判断字符串是否有效（左括号必须用相同类型的右括号闭合，且以正确顺序闭合）。",
    example: '输入：s = "()[]{}"  ->  输出：True\n输入：s = "(]"      ->  输出：False\n输入：s = "{[]}"    ->  输出：True',
    hint: "用 list 当栈（stack = []）+ 字典存右括号到左括号的映射 pairs = {')': '(', ']': '[', '}': '{'}。遇到左括号就 stack.append(ch)；遇到右括号就检查栈顶是不是对应的左括号，匹配就 stack.pop()，不匹配或栈空就返回 False。",
    pitfalls: [
      "遇到右括号准备看栈顶或 stack.pop() 之前，一定要先判断 if not stack:（否则输入 \"]\" 会报 IndexError）。",
      "遍历结束后不能直接 return True！必须 return len(stack) == 0（或 return not stack），防止输入 \"[\" 这种只进没出的左括号被误判成 True。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starter: `def is_valid(s: str) -> bool:
    # 提示：用 list 当栈（.append / .pop），用 dict 存左右括号配对
    pass
`,
    code: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)
    return len(stack) == 0`,
    testCode: `
def run_tests(ns):
    if "is_valid" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 is_valid(s)", "actual": "未找到函数", "error": "请不要修改函数名 is_valid"}]
    fn = ns["is_valid"]
    cases = [
        ("()", True),
        ("()[]{}", True),
        ("(]", False),
        ("([)]", False),
        ("{[]}", True),
        ("[", False),
        ("]", False),
    ]
    results = []
    for idx, (s, exp) in enumerate(cases, 1):
        try:
            got = fn(s)
            ok = (got is exp) or (got == exp and isinstance(got, bool))
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"s = {s!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"s = {s!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p08-group-anagrams",
    num: "08",
    title: "字母异位词分组（LeetCode 49）",
    topic: "哈希表",
    difficulty: "中等",
    batch: "练习 03",
    status: "reviewed",
    dateAdded: "2026-11-30",
    description: "给你一个字符串数组 strs，请把「字母异位词」（字母完全相同但排列顺序不同的单词，如 eat 和 tea）组合在一起，按任意顺序返回分组列表。",
    example: '输入：strs = ["eat", "tea", "tan", "ate", "nat", "bat"]\n输出：[["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]',
    hint: "互为字母异位词的单词，把字母排序后一定完全一样！用 defaultdict(list) 分组，把 tuple(sorted(word))（或 \"\".join(sorted(word))）作为 key，最后返回 list(groups.values())。",
    pitfalls: [
      "sorted(word) 返回的是 list（如 ['a', 'e', 't']），list 不能当字典的 key（会报 TypeError: unhashable type: 'list'），必须转成不可变的 tuple(sorted(word)) 或拼成字符串 \"\".join(sorted(word))！",
      "题目要求返回 list[list[str]]，别忘了把 groups.values() 外面包一层 list(...)：return list(groups.values())。"
    ],
    timeComplexity: "O(n * k log k)（k 为单词平均长度）",
    spaceComplexity: "O(n * k)",
    starter: `from collections import defaultdict

def group_anagrams(strs: list[str]) -> list[list[str]]:
    # 提示：互为异位词的单词 sorted(word) 相同，注意 list 不能直接当 dict 的 key！
    pass
`,
    code: `from collections import defaultdict

def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for word in strs:
        key = tuple(sorted(word))
        groups[key].append(word)
    return list(groups.values())`,
    testCode: `
def run_tests(ns):
    if "group_anagrams" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 group_anagrams(strs)", "actual": "未找到函数", "error": "请不要修改函数名 group_anagrams"}]
    fn = ns["group_anagrams"]
    cases = [
        (["eat", "tea", "tan", "ate", "nat", "bat"], [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]),
        ([""], [[""]]),
        (["a"], [["a"]]),
        (["ab", "ba", "abc"], [["ab", "ba"], ["abc"]]),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            if not isinstance(got, list) or not all(isinstance(g, list) for g in got):
                results.append({"name": f"用例 {idx}", "passed": False, "input": f"strs = {raw}", "expected": repr(exp), "actual": repr(got), "error": "返回值需要是列表套列表（如 list(groups.values())）"})
                continue
            ok = sorted(sorted(g) for g in got) == sorted(sorted(g) for g in exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"strs = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"strs = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p09-longest-substring",
    num: "09",
    title: "无重复字符的最长子串（LeetCode 3）",
    topic: "滑动窗口",
    difficulty: "中等",
    batch: "练习 03",
    status: "reviewed",
    dateAdded: "2026-11-30",
    description: "给定一个字符串 s，请你找出其中不含有重复字符的「最长连续子串」的长度（面试最高频中等题）。",
    example: '输入：s = "abcabcbb"  ->  输出：3（最长无重复子串为 "abc"）\n输入：s = "bbbbb"     ->  输出：1（"b"）\n输入：s = "pwwkew"    ->  输出：3（"wke"）',
    hint: "滑动窗口（双指针 left/right + 集合 window = set()）：right 每次右移一格；只要 s[right] 已经在 window 里，就用 while 不断 window.remove(s[left]) 且 left += 1 收缩左边界；然后 window.add(s[right])，更新 ans = max(ans, right - left + 1)。",
    pitfalls: [
      "收缩左边界要用 while（不是 if），因为要把重复字符之前的所有字符都从窗口左侧移除，比如 \"dvdf\" 遇到第二个 d 时。",
      "窗口当前长度是 right - left + 1（两端都是闭区间，别忘了 + 1！）。",
      "别清空整个 set 重来，只能从左边一格一格 window.remove(s[left])。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(min(n, 字符集大小))",
    starter: `def length_of_longest_substring(s: str) -> int:
    # 提示：双指针 left / right + window = set()（.add / .remove）
    pass
`,
    code: `def length_of_longest_substring(s: str) -> int:
    window = set()
    left = 0
    ans = 0
    for right in range(len(s)):
        while s[right] in window:
            window.remove(s[left])
            left += 1
        window.add(s[right])
        ans = max(ans, right - left + 1)
    return ans`,
    testCode: `
def run_tests(ns):
    if "length_of_longest_substring" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 length_of_longest_substring(s)", "actual": "未找到函数", "error": "请不要修改函数名 length_of_longest_substring"}]
    fn = ns["length_of_longest_substring"]
    cases = [
        ("abcabcbb", 3),
        ("bbbbb", 1),
        ("pwwkew", 3),
        ("", 0),
        (" ", 1),
        ("dvdf", 3),
    ]
    results = []
    for idx, (s, exp) in enumerate(cases, 1):
        try:
            got = fn(s)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"s = {s!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"s = {s!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p10-binary-search",
    num: "10",
    title: "二分查找（LeetCode 704）",
    topic: "二分查找",
    difficulty: "简单",
    batch: "练习 04",
    status: "new",
    dateAdded: "2026-12-01",
    description: "给你一个升序排列的整数列表 nums 和目标值 target，请用二分查找在 O(log n) 时间内找到 target 并返回其下标；如果不存在，返回 -1。",
    example: "输入：nums = [-1, 0, 3, 5, 9, 12], target = 9  ->  输出：4\n输入：nums = [-1, 0, 3, 5, 9, 12], target = 2  ->  输出：-1",
    hint: "左右闭区间 [left, right]：初始化 left = 0, right = len(nums) - 1；循环条件 while left <= right:，每次算中点 mid = (left + right) // 2，根据 nums[mid] 与 target 的大小关系收缩 left = mid + 1 或 right = mid - 1。",
    pitfalls: [
      "循环条件必须是 while left <= right:（带等号！否则像 nums = [5], target = 5 时 left == right == 0 进不去循环）。",
      "缩区间必须是 left = mid + 1 和 right = mid - 1，千万别漏写 +1 / -1，否则找不到目标时会死循环！",
      "算中点必须用整除 //（(left + right) // 2），Python 里单斜杠 / 会得到小数，不能当列表下标。"
    ],
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    starter: `def binary_search(nums: list[int], target: int) -> int:
    # 提示：left = 0, right = len(nums) - 1，while left <= right:
    pass
`,
    code: `def binary_search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
    testCode: `
def run_tests(ns):
    if "binary_search" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 binary_search(nums, target)", "actual": "未找到函数", "error": "请不要修改函数名 binary_search"}]
    fn = ns["binary_search"]
    cases = [
        ([-1, 0, 3, 5, 9, 12], 9, 4),
        ([-1, 0, 3, 5, 9, 12], 2, -1),
        ([5], 5, 0),
        ([5], -5, -1),
        ([], 1, -1),
    ]
    results = []
    for idx, (raw, target, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy(), target)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}, target = {target}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}, target = {target}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p11-max-subarray",
    num: "11",
    title: "最大子数组和（LeetCode 53）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "练习 04",
    status: "reviewed",
    dateAdded: "2026-12-04",
    description: "给你一个整数数组 nums，请你找出一个具有最大和的「连续子数组」（子数组最少包含一个元素），返回其最大和。",
    example: "输入：nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]  ->  输出：6（连续子数组 [4, -1, 2, 1] 的和最大，为 6）\n输入：nums = [-1, -2]                           ->  输出：-1",
    hint: "边遍历边做「贪心/动态规划」抉择：用 cur 表示「以当前数字结尾的最大子数组和」。如果前面的累积和 cur <= 0，带上它只会拖后腿，不如从当前数 num 重新开始！即 cur = max(num, cur + num)，再用 ans = max(ans, cur) 记录全局最大值。",
    pitfalls: [
      "ans 不能初始化成 0！如果数组全是负数（比如 [-1, -2]），答案应该是 -1 而不是 0。初始化要写 cur = ans = nums[0]，然后从 nums[1:] 开始遍历。",
      "子数组必须是「连续」的，不能跳过负数把正数全加起来。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def max_subarray(nums: list[int]) -> int:
    # 提示：cur 表示以当前元素结尾的最大和，前面拖后腿就从当前数重新开始
    pass
`,
    code: `def max_subarray(nums: list[int]) -> int:
    cur = nums[0]
    ans = nums[0]
    for num in nums[1:]:
        cur = max(num, cur + num)
        ans = max(ans, cur)
    return ans`,
    testCode: `
def run_tests(ns):
    if "max_subarray" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 max_subarray(nums)", "actual": "未找到函数", "error": "请不要修改函数名 max_subarray"}]
    fn = ns["max_subarray"]
    cases = [
        ([-2, 1, -3, 4, -1, 2, 1, -5, 4], 6),
        ([1], 1),
        ([5, 4, -1, 7, 8], 23),
        ([-1, -2], -1),
        ([-5, -1, -3], -1),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p12-container-with-most-water",
    num: "12",
    title: "盛最多水的容器（LeetCode 11）",
    topic: "双指针",
    difficulty: "中等",
    batch: "练习 04",
    status: "new",
    dateAdded: "2026-12-01",
    description: "给定一个整数数组 height，height[i] 表示第 i 根垂直柱子的高度。找出其中两根柱子，使它们与 x 轴构成的容器能装下最多的水，返回最大水量。",
    example: "输入：height = [1, 8, 6, 2, 5, 4, 8, 3, 7]  ->  输出：49（第 1 根高度 8 与第 8 根高度 7，宽 7，7 * 7 = 49）\n输入：height = [1, 1]                       ->  输出：1",
    hint: "对撞双指针：left = 0 放最左，right = len(height) - 1 放最右。当 left < right 时，算出当前水量 min(height[left], height[right]) * (right - left) 更新最大值，然后把「较矮的那一边」向中间移动一格。",
    pitfalls: [
      "水量取决于较短的那根柱子（木桶效应）：min(height[left], height[right]) * (right - left)。",
      "宽度是 right - left（两根柱子的间距），不是 right - left + 1！",
      "为什么要移动较矮的一边？因为宽度一定会变小，如果动高柱子，短板不会变高，水量只会更小；只有把矮柱子换掉才有可能找到更高的短板。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def max_area(height: list[int]) -> int:
    # 提示：对撞双指针 left = 0, right = len(height) - 1，每次移动较矮的一边
    pass
`,
    code: `def max_area(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    ans = 0
    while left < right:
        area = min(height[left], height[right]) * (right - left)
        ans = max(ans, area)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return ans`,
    testCode: `
def run_tests(ns):
    if "max_area" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 max_area(height)", "actual": "未找到函数", "error": "请不要修改函数名 max_area"}]
    fn = ns["max_area"]
    cases = [
        ([1, 8, 6, 2, 5, 4, 8, 3, 7], 49),
        ([1, 1], 1),
        ([4, 3, 2, 1, 4], 16),
        ([1, 2, 1], 2),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"height = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"height = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p13-valid-palindrome",
    num: "13",
    title: "验证回文串（LeetCode 125）",
    topic: "双指针",
    difficulty: "简单",
    batch: "练习 05",
    status: "reviewed",
    dateAdded: "2026-12-01",
    description: "如果在将所有大写字符转换为小写字符、并移除所有非字母数字字符之后，字符串正着读和反着读都一样，则认为是回文串。给你一个字符串 s，判断它是不是回文串（例如 \"i'm mi\" 过滤后是 \"immi\"，返回 True）。",
    example: "输入：s = \"i'm mi\"                           ->  输出：True（过滤后为 \"immi\"）\n输入：s = \"A man, a plan, a canal: Panama\"   ->  输出：True\n输入：s = \"race a car\"                       ->  输出：False",
    hint: "对撞双指针：left = 0 从头往右走，right = len(s) - 1 从尾往左走。遇到非字母数字字符（not s[left].isalnum()）就跳过；两边都停在有效字符后，比较 s[left].lower() == s[right].lower()，不等直接返回 False。",
    pitfalls: [
      "不要在未清洗的原串上直接用「中心扩散」！因为标点在左右分布可能不对称（如 \"a,,,ba\"），原串物理中点 ≠ 有效字符的真正中点；原地判断必须用两端向中间收缩的双指针，或者先过滤清洗再判断。",
      "内层跳过标点/空格的 while 循环里，一定要带上 left < right 条件，防止全是标点（如 \",,,\"）时下标越界报 IndexError。",
      "比较前别忘了 .lower() 统一大小写；判断字母或数字用 .isalnum()（不要用 .isalpha()，否则像 \"0P\" 这种带数字的用例会出错）。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)（先过滤清洗则为 O(n)）",
    starter: `def is_palindrome(s: str) -> bool:
    # 提示：对撞双指针 left = 0, right = len(s) - 1，跳过非字母数字字符并忽略大小写
    pass
`,
    code: `def is_palindrome(s: str) -> bool:
    # 写法 1：对撞双指针（O(1) 额外空间，推荐）
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True

# 写法 2：先过滤清洗再反转对比（O(n) 空间，最简洁）
def is_palindrome_v2(s: str) -> bool:
    cleaned = [c.lower() for c in s if c.isalnum()]
    return cleaned == cleaned[::-1]`,
    testCode: `
def run_tests(ns):
    if "is_palindrome" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 is_palindrome(s)", "actual": "未找到函数", "error": "请不要修改函数名 is_palindrome"}]
    fn = ns["is_palindrome"]
    cases = [
        ("i'm mi", True),
        ("A man, a plan, a canal: Panama", True),
        ("race a car", False),
        ("a,,,ba", True),
        (" ", True),
        ("0P", False),
        ("", True),
    ]
    results = []
    for idx, (s, exp) in enumerate(cases, 1):
        try:
            got = fn(s)
            ok = (got is exp) or (got == exp and isinstance(got, bool))
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"s = {s!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"s = {s!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p14-longest-palindromic-substring",
    num: "14",
    title: "最长回文子串（LeetCode 5）",
    topic: "双指针",
    difficulty: "中等",
    batch: "练习 05",
    status: "reviewed",
    dateAdded: "2026-12-01",
    description: "给你一个字符串 s，找到 s 中最长的回文子串（连续子串）。如果存在多个长度相同的最长回文子串，返回任意一个即可（面试超高频中等题）。",
    example: '输入：s = "babad"  ->  输出："bab"（"aba" 同样有效）\n输入：s = "cbbd"   ->  输出："bb"\n输入：s = "a"      ->  输出："a"',
    hint: "中心扩散法：遍历每个下标 i 作为回文中心，分别尝试奇数长度中心 expand(i, i) 和偶数长度中心 expand(i, i + 1)。在 expand(l, r) 中只要不越界且 s[l] == s[r] 就向两边扩散（l -= 1, r += 1），最后返回 s[l + 1 : r] 并不断更新最长答案。",
    pitfalls: [
      "回文中心分奇偶两种情况：奇数长度以单字符为中心 expand(i, i)（如 \"aba\"），偶数长度以相邻两字符为中心 expand(i, i + 1)（如 \"abba\"），两种都要尝试！",
      "while 循环停下来时，l 和 r 已经各自多往外走了一步（此时要么越界，要么 s[l] != s[r]），所以真正有效的闭区间是 [l + 1, r - 1]，Python 切片要写 s[l + 1 : r]（别写成 s[l : r + 1]）。",
      "辅助函数 def expand(l, r) 要先定义再调用，奇偶分支算完后都要参与更新答案并返回。"
    ],
    timeComplexity: "O(n²)",
    spaceComplexity: "O(n)（切片产生子串；只记起止下标可做到 O(1)）",
    starter: `def longest_palindrome(s: str) -> str:
    # 提示：中心扩散法，对每个 i 分别尝试奇数中心 (i, i) 和偶数中心 (i, i + 1)
    pass
`,
    code: `def longest_palindrome(s: str) -> str:
    def expand(l: int, r: int) -> str:
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1
            r += 1
        # 循环停下时 l 和 r 各多迈了一步，有效区间是 [l + 1, r - 1]
        return s[l + 1 : r]

    ans = ""
    for i in range(len(s)):
        # 奇数长度（单中心）和偶数长度（双中心）都要尝试
        odd = expand(i, i)
        even = expand(i, i + 1)
        if len(odd) > len(ans):
            ans = odd
        if len(even) > len(ans):
            ans = even
    return ans`,
    testCode: `
def run_tests(ns):
    if "longest_palindrome" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 longest_palindrome(s)", "actual": "未找到函数", "error": "请不要修改函数名 longest_palindrome"}]
    fn = ns["longest_palindrome"]
    cases = [
        ("babad", ["bab", "aba"]),
        ("cbbd", ["bb"]),
        ("a", ["a"]),
        ("ac", ["a", "c"]),
        ("racecar", ["racecar"]),
        ("aaaa", ["aaaa"]),
        ("", [""]),
    ]
    results = []
    for idx, (s, valid_list) in enumerate(cases, 1):
        exp_str = " 或 ".join(repr(v) for v in valid_list)
        try:
            got = fn(s)
            ok = isinstance(got, str) and (got in valid_list)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"s = {s!r}", "expected": exp_str, "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"s = {s!r}", "expected": exp_str, "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p15-best-time-buy-sell-stock",
    num: "15",
    title: "买卖股票的最佳时机（LeetCode 121）",
    topic: "贪心",
    difficulty: "简单",
    batch: "练习 06",
    status: "reviewed",
    dateAdded: "2026-12-02",
    description: "给定一个数组 prices，它的第 i 个元素 prices[i] 表示一支给定股票第 i 天的价格。你只能选择某一天买入这只股票，并选择在未来的某一个不同的日子卖出该股票。设计一个算法计算你能获取的最大利润；如果不能获取任何利润，返回 0。",
    example: "输入：prices = [7, 1, 5, 3, 6, 4]  ->  输出：5（第 2 天价格 1 买入，第 5 天价格 6 卖出，利润 6 - 1 = 5）\n输入：prices = [7, 6, 4, 3, 1]     ->  输出：0（价格一直跌，不买卖利润为 0）",
    hint: "一次遍历 + 维护历史最低价：边走边记录「到今天为止见过的最低买入价 min_price」，再用当前价格减去 min_price 更新最大利润 max_profit = max(max_profit, price - min_price)。",
    pitfalls: [
      "不能先用 max(prices) - min(prices)！因为必须「先买后卖」，最低价如果出现在最高价之后（比如 [7, 6, 4, 3, 1]）就不能算。",
      "min_price 初始可以设为 float('inf')（或 prices[0]），max_profit 初始为 0（保证亏钱时返回 0 而不是负数）。",
      "不要写两层 for 循环暴力枚举（O(n²) 数据量大时会超时），边遍历边更新历史最低价只需 O(n)。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def max_profit(prices: list[int]) -> int:
    # 提示：边遍历边维护 min_price（历史最低价）和 max_profit（最大利润）
    pass
`,
    code: `def max_profit(prices: list[int]) -> int:
    min_price = float("inf")
    max_profit_val = 0
    for price in prices:
        min_price = min(min_price, price)
        max_profit_val = max(max_profit_val, price - min_price)
    return max_profit_val`,
    testCode: `
def run_tests(ns):
    if "max_profit" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 max_profit(prices)", "actual": "未找到函数", "error": "请不要修改函数名 max_profit"}]
    fn = ns["max_profit"]
    cases = [
        ([7, 1, 5, 3, 6, 4], 5),
        ([7, 6, 4, 3, 1], 0),
        ([1, 2], 1),
        ([2, 4, 1], 2),
        ([5], 0),
        ([], 0),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"prices = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"prices = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p16-climbing-stairs",
    num: "16",
    title: "爬楼梯（LeetCode 70）",
    topic: "动态规划",
    difficulty: "简单",
    batch: "练习 06",
    status: "reviewed",
    dateAdded: "2026-12-04",
    description: "假设你正在爬楼梯。需要 n 阶你才能到达楼顶。每次你可以爬 1 或 2 个台阶。你有多少种不同的方法可以爬到楼顶呢？（n >= 1）",
    example: "输入：n = 2  ->  输出：2（1+1 或 2）\n输入：n = 3  ->  输出：3（1+1+1、1+2 或 2+1）",
    hint: "逆推找规律：想跨到第 i 阶，最后一步要么从第 i - 1 阶跨 1 步上来，要么从第 i - 2 阶跨 2 步上来，所以方法数 f(i) = f(i - 1) + f(i - 2)（就是斐波那契数列！）。用两个变量 a, b 滚动更新即可。",
    pitfalls: [
      "千万别直接写朴素递归 return climb_stairs(n - 1) + climb_stairs(n - 2)，n = 40 时会重复计算上亿次直接超时！用 for 循环滚动变量只需 O(n)。",
      "记得处理边界：n <= 2 时直接返回 n。",
      "Python 滚动赋值可以直接写一行：a, b = b, a + b（会先算完右边再一起赋值，不用临时变量）。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def climb_stairs(n: int) -> int:
    # 提示：第 i 阶的方法数 = 第 i-1 阶 + 第 i-2 阶，用循环滚动更新
    pass
`,
    code: `def climb_stairs(n: int) -> int:
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
    testCode: `
def run_tests(ns):
    if "climb_stairs" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 climb_stairs(n)", "actual": "未找到函数", "error": "请不要修改函数名 climb_stairs"}]
    fn = ns["climb_stairs"]
    cases = [
        (1, 1),
        (2, 2),
        (3, 3),
        (4, 5),
        (5, 8),
        (10, 89),
    ]
    results = []
    for idx, (n, exp) in enumerate(cases, 1):
        try:
            got = fn(n)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"n = {n}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"n = {n}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p17-merge-intervals",
    num: "17",
    title: "合并区间（LeetCode 56）",
    topic: "排序",
    difficulty: "中等",
    batch: "练习 06",
    status: "reviewed",
    dateAdded: "2026-12-04",
    description: "以数组 intervals 表示若干个区间的集合，其中单个区间为 [start, end]。请你合并所有重叠的区间，并返回一个不重叠的区间数组（面试高频实用题）。",
    example: "输入：intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]\n输出：[[1, 6], [8, 10], [15, 18]]（[1, 3] 和 [2, 6] 重叠，合并为 [1, 6]）\n输入：intervals = [[1, 4], [4, 5]]\n输出：[[1, 5]]",
    hint: "先按每个区间的左端点排序：intervals.sort(key=lambda x: x[0])。准备结果列表 merged = []，遍历每个区间 [s, e]：如果 merged 为空，或者当前左端点 s > merged[-1][1]（不重叠），就直接 append；否则有重叠，把 merged[-1][1] 更新为 max(merged[-1][1], e)。",
    pitfalls: [
      "一定要先按左端点排序！否则像 [[1, 4], [0, 4]] 这种乱序区间就合并不了。",
      "合并右端点时不能直接写成 merged[-1][1] = e，必须取 max(merged[-1][1], e)！因为可能出现大区间包住小区间的情况，如 [1, 4] 和 [2, 3]。",
      "题目规定边界相接也算重叠（如 [1, 4] 和 [4, 5]），所以不重叠的条件是严格大于 s > merged[-1][1]。"
    ],
    timeComplexity: "O(n log n)（排序开销）",
    spaceComplexity: "O(n)",
    starter: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    # 提示：先按区间起点排序 intervals.sort(key=lambda x: x[0])，再逐个与 merged[-1] 比较
    pass
`,
    code: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    merged = []
    for start, end in intervals:
        if not merged or start > merged[-1][1]:
            merged.append([start, end])
        else:
            merged[-1][1] = max(merged[-1][1], end)
    return merged`,
    testCode: `
def run_tests(ns):
    if "merge_intervals" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 merge_intervals(intervals)", "actual": "未找到函数", "error": "请不要修改函数名 merge_intervals"}]
    fn = ns["merge_intervals"]
    cases = [
        ([[1, 3], [2, 6], [8, 10], [15, 18]], [[1, 6], [8, 10], [15, 18]]),
        ([[1, 4], [4, 5]], [[1, 5]]),
        ([[1, 4], [0, 4]], [[0, 4]]),
        ([[1, 4], [2, 3]], [[1, 4]]),
        ([[5, 7]], [[5, 7]]),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            cloned = [item.copy() for item in raw]
            got = fn(cloned)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"intervals = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"intervals = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p18-add-strings",
    num: "18",
    title: "字符串相加（LeetCode 415）",
    topic: "双指针",
    difficulty: "简单",
    batch: "练习 07",
    status: "reviewed",
    dateAdded: "2026-12-06",
    description: "给定两个字符串形式的非负整数 num1 和 num2，计算它们的和并同样以字符串形式返回。注意：不能直接使用 int(num1) + int(num2) 把整个大整数转成 int（大数相加面试真题，阿里/字节高频）。",
    example: '输入：num1 = "11", num2 = "123"   ->  输出："134"\n输入：num1 = "456", num2 = "77"   ->  输出："533"\n输入：num1 = "999", num2 = "1"    ->  输出："1000"',
    hint: "模拟小学竖式加法：双指针 i = len(num1) - 1、j = len(num2) - 1 从右往左走，再用 carry = 0 记进位。只要 i >= 0 or j >= 0 or carry > 0，就取出当前位（越界则补 0）相加，把 total % 10 存进列表 res，carry = total // 10，最后把 res 反转并 \"\".join(...)。",
    pitfalls: [
      "while 条件一定写 while i >= 0 or j >= 0 or carry:，千万别忘了最后的 or carry，否则 \"999\" + \"1\" 最高位进的 1 会丢掉！",
      "两个字符串长度可能不一样，取位时先判断 x = int(num1[i]) if i >= 0 else 0（单个数字字符转 int 是面试允许的，也可以用 ord(ch) - ord('0')）。",
      "我们是从低位往高位算的，append 进 res 后最后一定要反转：\"\".join(res[::-1])（或者 res.reverse() 再 join）。"
    ],
    timeComplexity: "O(max(m, n))",
    spaceComplexity: "O(max(m, n))",
    starter: `def add_strings(num1: str, num2: str) -> str:
    # 提示：双指针 i, j 从两个字符串末尾往前扫，并用 carry 记录进位（不要直接 int(num1) + int(num2)）
    pass
`,
    code: `def add_strings(num1: str, num2: str) -> str:
    i, j = len(num1) - 1, len(num2) - 1
    carry = 0
    res = []
    while i >= 0 or j >= 0 or carry:
        x = int(num1[i]) if i >= 0 else 0
        y = int(num2[j]) if j >= 0 else 0
        total = x + y + carry
        res.append(str(total % 10))
        carry = total // 10
        i -= 1
        j -= 1
    return "".join(res[::-1])`,
    testCode: `
def run_tests(ns):
    if "add_strings" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 add_strings(num1, num2)", "actual": "未找到函数", "error": "请不要修改函数名 add_strings"}]
    fn = ns["add_strings"]
    cases = [
        ("11", "123", "134"),
        ("456", "77", "533"),
        ("0", "0", "0"),
        ("999", "1", "1000"),
        ("1", "99", "100"),
    ]
    results = []
    for idx, (a, b, exp) in enumerate(cases, 1):
        try:
            got = fn(a, b)
            ok = isinstance(got, str) and got == exp
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"num1 = {a!r}, num2 = {b!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"num1 = {a!r}, num2 = {b!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p19-longest-consecutive",
    num: "19",
    title: "最长连续序列（LeetCode 128）",
    topic: "哈希表",
    difficulty: "中等",
    batch: "练习 07",
    status: "reviewed",
    dateAdded: "2026-12-06",
    description: "给定一个未排序的整数数组 nums，找出数字连续的最长序列（不要求序列元素在原数组中连续）的长度。要求时间复杂度为 O(n)（大厂面试高频热题）。",
    example: "输入：nums = [100, 4, 200, 1, 3, 2]            ->  输出：4（最长连续序列是 [1, 2, 3, 4]）\n输入：nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]  ->  输出：9",
    hint: "先把所有数放进集合 num_set = set(nums) 去重并实现 O(1) 查找。遍历 num_set 里的每个数 num：只有当 num - 1 不在 num_set 里（说明 num 是某段连续序列的「起点」！）才用 while 往后数 num + 1, num + 2...，这样每个数字最多只会被数一次。",
    pitfalls: [
      "为什么不能直接 sort()？排序是 O(n log n)，不满足题目要求的 O(n)；而且用 set +「只从起点开始数」比排序更好写！",
      "核心关键判断：if num - 1 not in num_set:！漏掉这句就会退化成 O(n²)，大厂面试官最看重这一行优化。",
      "直接遍历去重后的 num_set（for num in num_set:），不要遍历原列表 nums，避免重复数字白算一遍。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starter: `def longest_consecutive(nums: list[int]) -> int:
    # 提示：先转成 num_set = set(nums)，只从“没有前驱 (num - 1 not in num_set)”的起点往后数
    pass
`,
    code: `def longest_consecutive(nums: list[int]) -> int:
    num_set = set(nums)
    ans = 0
    for num in num_set:
        # 只有当前数字是连续序列的起点时，才往后统计长度
        if num - 1 not in num_set:
            cur = num
            streak = 1
            while cur + 1 in num_set:
                cur += 1
                streak += 1
            ans = max(ans, streak)
    return ans`,
    testCode: `
def run_tests(ns):
    if "longest_consecutive" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 longest_consecutive(nums)", "actual": "未找到函数", "error": "请不要修改函数名 longest_consecutive"}]
    fn = ns["longest_consecutive"]
    cases = [
        ([100, 4, 200, 1, 3, 2], 4),
        ([0, 3, 7, 2, 5, 8, 4, 6, 0, 1], 9),
        ([], 0),
        ([1, 2, 0, 1], 3),
        ([9, 1, 4, 7, 3, -1, 0, 5, 8, -1, 6], 7),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p20-three-sum",
    num: "20",
    title: "三数之和（LeetCode 15）",
    topic: "双指针",
    difficulty: "中等",
    batch: "练习 07",
    status: "reviewed",
    dateAdded: "2026-12-06",
    description: "给你一个整数数组 nums，找出所有和为 0 且不重复的三元组 [nums[i], nums[j], nums[k]]（注意：答案中不可以包含重复的三元组；字节/快手/腾讯超高频题）。",
    example: "输入：nums = [-1, 0, 1, 2, -1, -4]  ->  输出：[[-1, -1, 2], [-1, 0, 1]]\n输入：nums = [0, 1, 1]              ->  输出：[]\n输入：nums = [0, 0, 0]              ->  输出：[[0, 0, 0]]",
    hint: "先 nums.sort() 排序！外层 i 固定第一个数，内层用对撞双指针 left = i + 1, right = n - 1 找两数之和等于 -nums[i]（总和小于 0 则 left += 1，大于 0 则 right -= 1）。重点在于外层 i 和找到答案后的 left、right 都要跳过重复数字。",
    pitfalls: [
      "必须先排序 nums.sort()，这样既能用双指针，又方便跳过相邻的重复数字。",
      "三处去重缺一不可：① 外层 if i > 0 and nums[i] == nums[i - 1]: continue（注意是和 i - 1 比，不是和 i + 1 比！）；② 找到一组解后，while left < right and nums[left] == nums[left + 1]: left += 1；③ while left < right and nums[right] == nums[right - 1]: right -= 1，然后再一起 left += 1, right -= 1。",
      "小剪枝：排序后如果 nums[i] > 0，后面的数全大于 0，三数之和不可能为 0，直接 break！"
    ],
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)（不计输出和排序栈）",
    starter: `def three_sum(nums: list[int]) -> list[list[int]]:
    # 提示：先 nums.sort()，外层固定 nums[i]，内层用 left = i + 1, right = len(nums) - 1 双指针 + 去重
    pass
`,
    code: `def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    n = len(nums)
    ans = []
    for i in range(n):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, n - 1
        while left < right:
            s = nums[i] + nums[left] + nums[right]
            if s < 0:
                left += 1
            elif s > 0:
                right -= 1
            else:
                ans.append([nums[i], nums[left], nums[right]])
                while left < right and nums[left] == nums[left + 1]:
                    left += 1
                while left < right and nums[right] == nums[right - 1]:
                    right -= 1
                left += 1
                right -= 1
    return ans`,
    testCode: `
def run_tests(ns):
    if "three_sum" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 three_sum(nums)", "actual": "未找到函数", "error": "请不要修改函数名 three_sum"}]
    fn = ns["three_sum"]
    cases = [
        ([-1, 0, 1, 2, -1, -4], [[-1, -1, 2], [-1, 0, 1]]),
        ([0, 1, 1], []),
        ([0, 0, 0], [[0, 0, 0]]),
        ([0, 0, 0, 0], [[0, 0, 0]]),
        ([-2, 0, 0, 2, 2], [[-2, 0, 2]]),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            if not isinstance(got, list) or not all(isinstance(t, list) and len(t) == 3 for t in got):
                results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": "返回值需要是三元组列表（如 [[-1, 0, 1]]）"})
                continue
            norm_got = [sorted(t) for t in got]
            norm_exp = [sorted(t) for t in exp]
            has_dup = len({tuple(t) for t in norm_got}) != len(norm_got)
            ok = (not has_dup) and sorted(norm_got) == sorted(norm_exp)
            err = "结果中包含重复三元组，检查去重逻辑" if has_dup else None
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": err})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p21-merge-sorted-array",
    num: "21",
    title: "合并两个有序数组（LeetCode 88）",
    topic: "双指针",
    difficulty: "简单",
    batch: "练习 08",
    status: "reviewed",
    dateAdded: "2026-12-08",
    description: "给你两个按非递减顺序排列的整数数组 nums1 和 nums2，另有两个整数 m 和 n，分别表示 nums1 和 nums2 中的有效元素数目。请你合并 nums2 到 nums1 中，使合并后的数组同样按非递减顺序排列（原地修改 nums1，不需要返回值；nums1 长度为 m + n，后 n 位是 0 占位）。",
    example: "输入：nums1 = [1, 2, 3, 0, 0, 0], m = 3, nums2 = [2, 5, 6], n = 3\n输出：原地变为 [1, 2, 2, 3, 5, 6]",
    hint: "逆向双指针！如果从前往后放会覆盖 nums1 还没读到的数，不如「从后往前」挑大的数往 nums1[m + n - 1] 填：p1 = m - 1, p2 = n - 1, p = m + n - 1。只要 p2 >= 0（nums2 还有剩余），就把较大的那个放到 nums1[p]，然后对应指针减 1。",
    pitfalls: [
      "为什么从后往前填不会覆盖？因为 nums1 末尾正好有 n 个空位，就算把 nums2 全塞进去，最多也只是追上 p1，绝不会盖住未读元素！",
      "循环条件只写 while p2 >= 0: 就够了——如果 nums2 先放完（p2 < 0），nums1 前面剩下的本来就在原地且有序；但如果 nums1 先用完（p1 < 0），还要把 nums2 剩下的拷过去，所以里面判断 p1 >= 0 and nums1[p1] > nums2[p2]。",
      "题目要求原地修改 nums1，千万别写 nums1 = sorted(...)，那样只是改了局部变量指向，原列表没变！"
    ],
    timeComplexity: "O(m + n)",
    spaceComplexity: "O(1)",
    starter: `def merge_sorted_array(nums1: list[int], m: int, nums2: list[int], n: int) -> None:
    # 提示：从后往前填！p1 = m - 1, p2 = n - 1, p = m + n - 1（原地修改 nums1，不用 return）
    pass
`,
    code: `def merge_sorted_array(nums1: list[int], m: int, nums2: list[int], n: int) -> None:
    p1, p2, p = m - 1, n - 1, m + n - 1
    while p2 >= 0:
        if p1 >= 0 and nums1[p1] > nums2[p2]:
            nums1[p] = nums1[p1]
            p1 -= 1
        else:
            nums1[p] = nums2[p2]
            p2 -= 1
        p -= 1`,
    testCode: `
def run_tests(ns):
    if "merge_sorted_array" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 merge_sorted_array(nums1, m, nums2, n)", "actual": "未找到函数", "error": "请不要修改函数名 merge_sorted_array"}]
    fn = ns["merge_sorted_array"]
    cases = [
        ([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3, [1, 2, 2, 3, 5, 6]),
        ([1], 1, [], 0, [1]),
        ([0], 0, [1], 1, [1]),
        ([4, 5, 6, 0, 0, 0], 3, [1, 2, 3], 3, [1, 2, 3, 4, 5, 6]),
    ]
    results = []
    for idx, (a, m, b, n, exp) in enumerate(cases, 1):
        try:
            nums1 = a.copy()
            fn(nums1, m, b.copy(), n)
            ok = (nums1 == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums1={a}, m={m}, nums2={b}, n={n}", "expected": repr(exp), "actual": repr(nums1), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums1={a}, m={m}, nums2={b}, n={n}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p22-subarray-sum-k",
    num: "22",
    title: "和为 K 的子数组（LeetCode 560）",
    topic: "哈希表",
    difficulty: "中等",
    batch: "练习 08",
    status: "reviewed",
    dateAdded: "2026-12-08",
    description: "给你一个整数数组 nums（可能包含负数和 0）和一个整数 k，请你统计并返回该数组中「和为 k 的连续子数组」的个数（大厂高频中等题）。",
    example: "输入：nums = [1, 1, 1], k = 2       ->  输出：2（[1, 1] 出现两次）\n输入：nums = [1, 2, 3], k = 3       ->  输出：2（[1, 2] 和 [3]）\n输入：nums = [1, -1, 0], k = 0      ->  输出：3",
    hint: "前缀和 + 哈希表（跟两数之和同款思维！）：边遍历边累加前缀和 pre_sum，用字典 count = {0: 1} 记录「每种前缀和之前出现过几次」。如果之前出现过 pre_sum - k，说明中间那一段子数组的和正好是 k，直接 ans += count.get(pre_sum - k, 0)，再更新 count[pre_sum] += 1。",
    pitfalls: [
      "为什么不能用滑动窗口？因为 nums 里可能有负数和 0！窗口右扩时和不一定变大、左缩时和不一定变小，不满足单调性。",
      "核心初始化别漏：count = {0: 1}（或 defaultdict(int) 后先写 count[0] = 1）！表示「什么都不选时前缀和为 0 出现过 1 次」，否则从下标 0 开始恰好凑够 k 的子数组（比如 [1, 2], k = 3）会漏掉。",
      "跟两数之和一样，必须「先查 count[pre_sum - k] 累加答案，再把当前 pre_sum 存进 count」，防止 k = 0 时自己减自己多算 1 次。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starter: `def subarray_sum(nums: list[int], k: int) -> int:
    # 提示：前缀和 pre_sum + 字典 count = {0: 1}，先查 pre_sum - k 再存 pre_sum
    pass
`,
    code: `def subarray_sum(nums: list[int], k: int) -> int:
    count = {0: 1}
    pre_sum = 0
    ans = 0
    for num in nums:
        pre_sum += num
        ans += count.get(pre_sum - k, 0)
        count[pre_sum] = count.get(pre_sum, 0) + 1
    return ans`,
    testCode: `
def run_tests(ns):
    if "subarray_sum" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 subarray_sum(nums, k)", "actual": "未找到函数", "error": "请不要修改函数名 subarray_sum"}]
    fn = ns["subarray_sum"]
    cases = [
        ([1, 1, 1], 2, 2),
        ([1, 2, 3], 3, 2),
        ([1, -1, 0], 0, 3),
        ([0, 0, 0], 0, 6),
        ([-1, -1, 1], 0, 1),
    ]
    results = []
    for idx, (raw, k, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy(), k)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}, k = {k}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}, k = {k}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p23-search-rotated-array",
    num: "23",
    title: "搜索旋转排序数组（LeetCode 33）",
    topic: "二分查找",
    difficulty: "中等",
    batch: "练习 08",
    status: "reviewed",
    dateAdded: "2026-12-08",
    description: "整数数组 nums 原来按升序排列（元素互不相同），在某个位置旋转了一段（例如 [0,1,2,4,5,6,7] 变成 [4,5,6,7,0,1,2]）。请你用 O(log n) 的二分查找找出 target 的下标，不存在返回 -1（字节/腾讯高频二分变形题）。",
    example: "输入：nums = [4, 5, 6, 7, 0, 1, 2], target = 0  ->  输出：4\n输入：nums = [4, 5, 6, 7, 0, 1, 2], target = 3  ->  输出：-1\n输入：nums = [1], target = 0                    ->  输出：-1",
    hint: "把旋转数组从中间 mid 劈开，左半边 [left, mid] 和右半边 [mid, right] 中「必定至少有一半是完全有序的」！先判断哪半边有序（看 nums[left] <= nums[mid]）：如果左半边有序，就检查 target 是否落在 [nums[left], nums[mid]) 里，是就去左边找，否则去右边；反之如果右半边有序，就检查 target 是否落在 (nums[mid], nums[right]] 里。",
    pitfalls: [
      "判断左半边有序一定要带等号：if nums[left] <= nums[mid]:！因为当区间只剩 2 个元素时（比如 [3, 1], target = 1），mid 算出来等于 left，不带等号就会误判成右半边有序。",
      "判断 target 是否在有序那一半的范围内时，两端边界都要比较：nums[left] <= target < nums[mid]（或者 nums[mid] < target <= nums[right]），只比一边就会出错！",
      "题目要求 O(log n)，直接用 for 循环或 nums.index()（O(n)）在面试里不算通过哦。"
    ],
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    starter: `def search_rotated(nums: list[int], target: int) -> int:
    # 提示：二分每次 mid 劈开后，左右必有一半是有序的，先判断 nums[left] <= nums[mid]
    pass
`,
    code: `def search_rotated(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[left] <= nums[mid]:  # 左半边有序
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:                        # 右半边有序
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1
    return -1`,
    testCode: `
def run_tests(ns):
    if "search_rotated" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 search_rotated(nums, target)", "actual": "未找到函数", "error": "请不要修改函数名 search_rotated"}]
    fn = ns["search_rotated"]
    cases = [
        ([4, 5, 6, 7, 0, 1, 2], 0, 4),
        ([4, 5, 6, 7, 0, 1, 2], 3, -1),
        ([1], 0, -1),
        ([1], 1, 0),
        ([3, 1], 1, 1),
        ([5, 1, 3], 5, 0),
    ]
    results = []
    for idx, (raw, target, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy(), target)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}, target = {target}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}, target = {target}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p24-spiral-matrix",
    num: "24",
    title: "螺旋矩阵（LeetCode 54）",
    topic: "模拟",
    difficulty: "中等",
    batch: "练习 09",
    status: "new",
    dateAdded: "2026-12-10",
    description: "给你一个 m 行 n 列的二维矩阵 matrix，请按照顺时针螺旋顺序，返回矩阵中的所有元素（字节高频真题 / 今天实战考过！）。",
    example: "输入：matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\n输出：[1, 2, 3, 6, 9, 8, 7, 4, 5]\n输入：matrix = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]\n输出：[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]",
    hint: "最稳的「四边界收缩法」：维护四个边界 top = 0, bottom = m - 1, left = 0, right = n - 1。循环 while top <= bottom and left <= right: 按「从左到右（走完 top += 1）→ 从上到下（走完 right -= 1）→ 从右到左（走完 bottom -= 1）→ 从下到上（走完 left += 1）」的顺序遍历一圈。",
    pitfalls: [
      "最容易漏掉的边界坑：在走第 3 步（从右到左）之前，必须先判断 if top <= bottom:；在走第 4 步（从下到上）之前，必须先判断 if left <= right:！否则遇到 1×N 单行矩阵或 M×1 单列矩阵时，会把同一行/同一列重复遍历一遍！",
      "Python 的 range(right, left - 1, -1) 和 range(bottom, top - 1, -1) 是左闭右开，倒序走的时候终点要写 left - 1 / top - 1，步长写 -1。",
      "写之前先判断空矩阵：if not matrix or not matrix[0]: return []。"
    ],
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(1)（不计返回结果数组）",
    starter: `def spiral_order(matrix: list[list[int]]) -> list[int]:
    # 提示：维护 top, bottom, left, right 四个边界，走完一圈往里缩；向左和向上前记得再检查一次边界！
    pass
`,
    code: `def spiral_order(matrix: list[list[int]]) -> list[int]:
    if not matrix or not matrix[0]:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    res = []

    while top <= bottom and left <= right:
        # 1. 上边：从左到右
        for col in range(left, right + 1):
            res.append(matrix[top][col])
        top += 1

        # 2. 右边：从上到下
        for row in range(top, bottom + 1):
            res.append(matrix[row][right])
        right -= 1

        # 3. 下边：从右到左（需确认还有未遍历的行）
        if top <= bottom:
            for col in range(right, left - 1, -1):
                res.append(matrix[bottom][col])
            bottom -= 1

        # 4. 左边：从下到上（需确认还有未遍历的列）
        if left <= right:
            for row in range(bottom, top - 1, -1):
                res.append(matrix[row][left])
            left += 1

    return res`,
    testCode: `
def run_tests(ns):
    if "spiral_order" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 spiral_order(matrix)", "actual": "未找到函数", "error": "请不要修改函数名 spiral_order"}]
    fn = ns["spiral_order"]
    cases = [
        ([[1, 2, 3], [4, 5, 6], [7, 8, 9]], [1, 2, 3, 6, 9, 8, 7, 4, 5]),
        ([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]], [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]),
        ([[1, 2, 3]], [1, 2, 3]),
        ([[1], [2], [3]], [1, 2, 3]),
        ([[7]], [7]),
        ([], []),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            cloned = [row.copy() for row in raw]
            got = fn(cloned)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"matrix = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"matrix = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p25-permutations",
    num: "25",
    title: "全排列（LeetCode 46）",
    topic: "回溯",
    difficulty: "中等",
    batch: "练习 09",
    status: "new",
    dateAdded: "2026-12-10",
    description: "给定一个不含重复数字的整数数组 nums，返回其所有可能的全排列（可以按任意顺序返回；快手/字节高频回溯基础题）。",
    example: "输入：nums = [1, 2, 3]  ->  输出：[[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]\n输入：nums = [0, 1]     ->  输出：[[0,1], [1,0]]",
    hint: "回溯经典三步曲（做选择 → 递归 → 撤销选择）：维护当前路径 path = [] 和已用集合/数组 used。当 len(path) == len(nums) 时，说明凑齐了一个排列，把 path.copy() 放进结果 res；否则遍历每个数字，若没用过就放进 path 并标记已用，递归下一层，回来后 path.pop() 并取消标记。",
    pitfalls: [
      "存进结果时一定要写 res.append(path.copy())（或者 path[:]）！如果直接写 res.append(path)，因为列表是引用类型，最后 path 全 pop 空了，res 里会变成一堆 []！",
      "递归返回后必须成对「撤销选择」：path.pop() 和 used[i] = False，否则后面的分支会被污染。",
      "全排列每个位置都能从任意未选过的数里挑，所以每层循环都是从下标 0 开始遍历（不是从 startIndex 开始，那是“组合/子集”的写法）。"
    ],
    timeComplexity: "O(n * n!)",
    spaceComplexity: "O(n)",
    starter: `def permute(nums: list[int]) -> list[list[int]]:
    # 提示：回溯模板（path + used），记得存结果时写 path.copy()，递归完记得 pop() 撤销选择
    pass
`,
    code: `def permute(nums: list[int]) -> list[list[int]]:
    res = []
    path = []
    used = [False] * len(nums)

    def backtrack():
        if len(path) == len(nums):
            res.append(path.copy())
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return res`,
    testCode: `
def run_tests(ns):
    if "permute" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 permute(nums)", "actual": "未找到函数", "error": "请不要修改函数名 permute"}]
    fn = ns["permute"]
    cases = [
        ([1, 2, 3], [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]),
        ([0, 1], [[0, 1], [1, 0]]),
        ([1], [[1]]),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            if not isinstance(got, list) or not all(isinstance(p, list) for p in got):
                results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": "返回值需要是二维列表"})
                continue
            has_dup = len({tuple(p) for p in got}) != len(got)
            ok = (not has_dup) and sorted(got) == sorted(exp)
            err = "结果中有重复排列或引用未拷贝（检查是否写了 path.copy()）" if has_dup else None
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": err})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p26-number-of-islands",
    num: "26",
    title: "岛屿数量（LeetCode 200）",
    topic: "网格搜索",
    difficulty: "中等",
    batch: "练习 09",
    status: "new",
    dateAdded: "2026-12-10",
    description: "给你一个由 '1'（陆地）和 '0'（水）组成的 m×n 二维网格 grid，请你计算网格中岛屿的数量（上下左右四个方向相连的 '1' 算同一座岛屿；滴滴/阿里/字节高频二维数组题）。",
    example: "输入：grid = [\n  ['1', '1', '0', '0'],\n  ['1', '1', '0', '0'],\n  ['0', '0', '1', '0'],\n  ['0', '0', '0', '1']\n]\n输出：3",
    hint: "把二维数组当地图「扫雷+沉岛」：两层循环遍历每个格子 (r, c)。只要发现 grid[r][c] == '1'，说明遇到新岛屿，ans += 1，然后立刻启动 dfs(r, c) 把这整座岛连着的所有 '1' 都原地改成 '0'（沉掉），防止后面重复计算。",
    pitfalls: [
      "注意 grid 里的元素是字符串 '1' 和 '0'，不是整数 1 和 0！判断时别写错成 grid[r][c] == 1。",
      "在 dfs(r, c) 里一定要先写越界和遇水返回条件：if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != '1': return。",
      "一定要先标沉 grid[r][c] = '0'，再去递归上下左右四个方向，否则相邻格子互相来回递归会无限死循环（RecursionError）！"
    ],
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(m * n)（最坏递归栈深度）",
    starter: `def num_islands(grid: list[list[str]]) -> int:
    # 提示：遇到 '1' 就 ans += 1，并用 dfs(r, c) 把整座岛相连的 '1' 都沉成 '0'
    pass
`,
    code: `def num_islands(grid: list[list[str]]) -> int:
    if not grid or not grid[0]:
        return 0
    rows, cols = len(grid), len(grid[0])

    def dfs(r: int, c: int) -> None:
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != "1":
            return
        grid[r][c] = "0"  # 标记已访问（沉岛），防止死循环
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)

    ans = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                ans += 1
                dfs(r, c)
    return ans`,
    testCode: `
def run_tests(ns):
    if "num_islands" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 num_islands(grid)", "actual": "未找到函数", "error": "请不要修改函数名 num_islands"}]
    fn = ns["num_islands"]
    cases = [
        ([["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]], 1),
        ([["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]], 3),
        ([["0","0"],["0","0"]], 0),
        ([["1"]], 1),
        ([], 0),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            cloned = [row.copy() for row in raw]
            got = fn(cloned)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"grid = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"grid = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  }
  // <!-- APPEND_NEW_PROBLEMS_HERE -->
];
