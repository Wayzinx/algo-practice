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
    id: "p11-reverse-linked-list",
    num: "11",
    title: "反转链表（LeetCode 206）",
    topic: "链表",
    difficulty: "简单",
    batch: "练习 04",
    status: "new",
    dateAdded: "2026-12-01",
    description: "给你单链表的头节点 head，请你反转链表，并返回反转后的链表头节点（面试最经典链表入门题）。",
    example: "输入：1 -> 2 -> 3 -> 4 -> 5  ->  输出：5 -> 4 -> 3 -> 2 -> 1\n输入：[]                     ->  输出：[]",
    hint: "准备两个指针：prev = None，curr = head。while curr: 每次做固定 4 步：① 先存下家 nxt = curr.next；② 调转箭头 curr.next = prev；③ prev 往前走 prev = curr；④ curr 往前走 curr = nxt。循环结束后返回 prev。",
    pitfalls: [
      "改写 curr.next = prev 之前，必须先用 nxt = curr.next 存住后面的节点，否则链表直接断掉再也找不到了！",
      "更新顺序不能反：先 prev = curr，再 curr = nxt。",
      "最后返回的是 prev，不是 curr（因为循环停下来的时候 curr 已经是 None 了）。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    # 提示：prev = None, curr = head，记住每次循环固定 4 步
    pass
`,
    code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    prev = None
    curr = head
    while curr:
        nxt = curr.next   # 1. 先存住下一个节点
        curr.next = prev  # 2. 反转当前节点的箭头
        prev = curr       # 3. prev 往前挪一步
        curr = nxt        # 4. curr 往前挪一步
    return prev`,
    testCode: `
def run_tests(ns):
    if "reverse_list" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 reverse_list(head)", "actual": "未找到函数", "error": "请不要修改函数名 reverse_list"}]
    fn = ns["reverse_list"]
    NodeCls = ns.get("ListNode")
    if NodeCls is None:
        class _FallbackNode:
            def __init__(self, val=0, next=None):
                self.val = val
                self.next = next
        NodeCls = _FallbackNode

    def build_list(arr):
        dummy = NodeCls(0)
        cur = dummy
        for v in arr:
            cur.next = NodeCls(v)
            cur = cur.next
        return dummy.next

    def to_list(node):
        res = []
        steps = 0
        while node is not None:
            steps += 1
            if steps > 100:
                raise ValueError("检测到链表成环（死循环）！检查是否正确更新了 curr.next 和 prev")
            res.append(node.val)
            node = node.next
        return res

    cases = [
        ([1, 2, 3, 4, 5], [5, 4, 3, 2, 1]),
        ([1, 2], [2, 1]),
        ([1], [1]),
        ([], []),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            head = build_list(raw)
            got_head = fn(head)
            got = to_list(got_head)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"head = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"head = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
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
    status: "new",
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
    id: "p16-merge-two-sorted-lists",
    num: "16",
    title: "合并两个有序链表（LeetCode 21）",
    topic: "链表",
    difficulty: "简单",
    batch: "练习 06",
    status: "new",
    dateAdded: "2026-12-02",
    description: "将两个升序链表 list1 和 list2 合并为一个新的升序链表并返回（新链表是通过拼接给定的两个链表的所有节点组成的）。",
    example: "输入：list1 = [1, 2, 4], list2 = [1, 3, 4]  ->  输出：[1, 1, 2, 3, 4, 4]\n输入：list1 = [], list2 = [0]              ->  输出：[0]",
    hint: "链表黄金套路——虚拟头节点（哨兵节点）dummy = ListNode(0)，再准备一个移动指针 cur = dummy。while list1 and list2: 谁的值小就把 cur.next 指向谁并往后挪；循环结束后把还没走完的那条链表直接整段接上：cur.next = list1 or list2，最后返回 dummy.next。",
    pitfalls: [
      "为什么要用 dummy = ListNode(0)？因为如果不用哨兵节点，还得单独写一堆 if 判断新链表的头节点是谁；有了 dummy，最后直接 return dummy.next 就行。",
      "移动指针 cur 每次都要往后挪一步（cur = cur.next），别只顾着挪 list1 或 list2。",
      "while list1 and list2 结束后，别忘了接上剩下的尾巴：cur.next = list1 if list1 else list2（简写就是 cur.next = list1 or list2）。"
    ],
    timeComplexity: "O(m + n)",
    spaceComplexity: "O(1)",
    starter: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def merge_two_lists(list1, list2):
    # 提示：建一个虚拟头节点 dummy = ListNode(0)，cur = dummy 往后串节点
    pass
`,
    code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def merge_two_lists(list1, list2):
    dummy = ListNode(0)
    cur = dummy
    while list1 and list2:
        if list1.val <= list2.val:
            cur.next = list1
            list1 = list1.next
        else:
            cur.next = list2
            list2 = list2.next
        cur = cur.next
    cur.next = list1 or list2
    return dummy.next`,
    testCode: `
def run_tests(ns):
    if "merge_two_lists" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 merge_two_lists(list1, list2)", "actual": "未找到函数", "error": "请不要修改函数名 merge_two_lists"}]
    fn = ns["merge_two_lists"]
    NodeCls = ns.get("ListNode")
    if NodeCls is None:
        class _FallbackNode:
            def __init__(self, val=0, next=None):
                self.val = val
                self.next = next
        NodeCls = _FallbackNode

    def build_list(arr):
        dummy = NodeCls(0)
        cur = dummy
        for v in arr:
            cur.next = NodeCls(v)
            cur = cur.next
        return dummy.next

    def to_list(node):
        res = []
        steps = 0
        while node is not None:
            steps += 1
            if steps > 200:
                raise ValueError("检测到链表成环（死循环）！检查是否正确更新了 cur.next")
            res.append(node.val)
            node = node.next
        return res

    cases = [
        ([1, 2, 4], [1, 3, 4], [1, 1, 2, 3, 4, 4]),
        ([], [], []),
        ([], [0], [0]),
        ([2, 5], [1, 3, 4, 6], [1, 2, 3, 4, 5, 6]),
    ]
    results = []
    for idx, (a, b, exp) in enumerate(cases, 1):
        try:
            got_head = fn(build_list(a), build_list(b))
            got = to_list(got_head)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"list1 = {a}, list2 = {b}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"list1 = {a}, list2 = {b}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p17-max-depth-binary-tree",
    num: "17",
    title: "二叉树的最大深度（LeetCode 104）",
    topic: "二叉树",
    difficulty: "简单",
    batch: "练习 06",
    status: "new",
    dateAdded: "2026-12-02",
    description: "给定一个二叉树的根节点 root，返回其最大深度（从根节点到最远叶子节点的最长路径上的节点数）。",
    example: "输入：root = [3, 9, 20, None, None, 15, 7]  ->  输出：3\n输入：root = [1, None, 2]                     ->  输出：2\n输入：root = []                               ->  输出：0",
    hint: "递归只需要 3 行：如果 root 为空返回 0；否则整棵树的深度 = 1 + max(左子树深度, 右子树深度)。也可以用速查表里的 deque 做层序遍历（BFS），每走完一层 depth += 1。",
    pitfalls: [
      "递归一定要先写终止条件：if not root: return 0，否则调用 root.left 会报 AttributeError: 'NoneType' object has no attribute 'left'。",
      "写递归时别试图在脑子里把每层都展开！只要相信 max_depth(root.left) 能返回左子树深度，当前层加上根节点自己就是 1 + max(left_h, right_h)。",
      "如果用 BFS 层序遍历，每轮外层循环开始前必须先用 level_size = len(q) 固定这一层有几个节点，再用 for _ in range(level_size): 弹出整层。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)（h 为树高，最坏 O(n)）",
    starter: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def max_depth(root) -> int:
    # 提示：空节点返回 0，否则返回 1 + max(左子树深度, 右子树深度)
    pass
`,
    code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# 写法 1：递归 DFS（面试最常用，3 行搞定）
def max_depth(root) -> int:
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))

# 写法 2：层序遍历 BFS（练 deque）
from collections import deque
def max_depth_bfs(root) -> int:
    if not root:
        return 0
    q = deque([root])
    depth = 0
    while q:
        for _ in range(len(q)):
            node = q.popleft()
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        depth += 1
    return depth`,
    testCode: `
def run_tests(ns):
    if "max_depth" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 max_depth(root)", "actual": "未找到函数", "error": "请不要修改函数名 max_depth"}]
    fn = ns["max_depth"]
    TreeCls = ns.get("TreeNode")
    if TreeCls is None:
        class _FallbackTreeNode:
            def __init__(self, val=0, left=None, right=None):
                self.val = val
                self.left = left
                self.right = right
        TreeCls = _FallbackTreeNode

    from collections import deque
    def build_tree(arr):
        if not arr or arr[0] is None:
            return None
        root = TreeCls(arr[0])
        q = deque([root])
        i = 1
        while q and i < len(arr):
            node = q.popleft()
            if i < len(arr) and arr[i] is not None:
                node.left = TreeCls(arr[i])
                q.append(node.left)
            i += 1
            if i < len(arr) and arr[i] is not None:
                node.right = TreeCls(arr[i])
                q.append(node.right)
            i += 1
        return root

    cases = [
        ([3, 9, 20, None, None, 15, 7], 3),
        ([1, None, 2], 2),
        ([], 0),
        ([1], 1),
        ([1, 2, None, 3, None, 4], 4),
    ]
    results = []
    for idx, (arr, exp) in enumerate(cases, 1):
        try:
            got = fn(build_tree(arr))
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"root = {arr}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"root = {arr}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  }
  // <!-- APPEND_NEW_PROBLEMS_HERE -->
];
