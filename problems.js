// =============================================================================
// 题库数据文件（以后出新题或更新踩坑笔记，只需要更新这里再 push 到 GitHub 即可！）
// =============================================================================
window.PROBLEMS = [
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
    status: "reviewed",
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
    status: "reviewed",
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
    status: "reviewed",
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
  },
  {
    id: "p27-coin-change",
    num: "27",
    title: "零钱兑换（LeetCode 322）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "练习 10",
    status: "reviewed",
    dateAdded: "2026-12-16",
    description: "给你一个整数数组 coins 表示不同面额的硬币，以及一个整数 amount 表示总金额。计算并返回可以凑成总金额所需的「最少硬币个数」；如果没有任何一种硬币组合能组成总金额，返回 -1（每种硬币的数量是无限的；大厂动规高频经典题）。",
    example: "输入：coins = [1, 2, 5], amount = 11  ->  输出：3（5 + 5 + 1 = 11）\n输入：coins = [2], amount = 3          ->  输出：-1\n输入：coins = [1], amount = 0          ->  输出：0",
    hint: "一维动态规划（完全背包最小值）：定义 dp[i] 表示「凑出金额 i 所需的最少硬币数」，创建 dp = [amount + 1] * (amount + 1)，设 dp[0] = 0。外层遍历硬币 coin，内层从 coin 到 amount 正序更新 dp[i] = min(dp[i], dp[i - coin] + 1)（直接从 coin 起步，连 if i >= coin 的判断都省掉了！）。最后判断 dp[amount] 是否大于 amount。",
    pitfalls: [
      "千万不能用贪心（每次优先拿最大硬币）！反例：coins = [1, 3, 4], amount = 6，贪心会选 4 + 1 + 1（3 枚），但最优解是 3 + 3（2 枚）。",
      "dp 初值不能设为 0 或 -1！因为状态转移是取 min(...)，必须初始化为不可能达到的大数（比如 amount + 1 或 float('inf')），同时单独设置 dp[0] = 0。",
      "内层循环从 coin 开始（range(coin, amount + 1)）不仅写法更短，在「完全背包求组合数」（如 LC 518 零钱兑换 II）里也是唯一正确的循环顺序，背这一套模板能通吃两道题！",
      "返回时别忘了处理无解情况：return -1 if dp[amount] > amount else dp[amount]。"
    ],
    timeComplexity: "O(amount * len(coins))",
    spaceComplexity: "O(amount)",
    starter: `def coin_change(coins: list[int], amount: int) -> int:
    # 提示：dp[i] 表示凑成金额 i 的最少硬币数，初始化为 [amount + 1] * (amount + 1)，dp[0] = 0
    pass
`,
    code: `def coin_change(coins: list[int], amount: int) -> int:
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for i in range(coin, amount + 1):
            dp[i] = min(dp[i], dp[i - coin] + 1)
    return -1 if dp[amount] > amount else dp[amount]`,
    testCode: `
def run_tests(ns):
    if "coin_change" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 coin_change(coins, amount)", "actual": "未找到函数", "error": "请不要修改函数名 coin_change"}]
    fn = ns["coin_change"]
    cases = [
        ([1, 2, 5], 11, 3),
        ([2], 3, -1),
        ([1], 0, 0),
        ([1, 3, 4], 6, 2),
        ([2, 5, 10, 1], 27, 4),
        ([186, 419, 83, 408], 6249, 20),
    ]
    results = []
    for idx, (coins, amount, exp) in enumerate(cases, 1):
        try:
            got = fn(coins.copy(), amount)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"coins = {coins}, amount = {amount}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"coins = {coins}, amount = {amount}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p28-trapping-rain-water",
    num: "28",
    title: "接雨水（LeetCode 42）",
    topic: "双指针",
    difficulty: "困难",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定 n 个非负整数表示每个宽度为 1 的柱子的高度图，计算按此排列的柱子，下雨之后能接多少雨水（字节/大厂压轴高频题）。",
    example: "输入：height = [0,1,0,2,1,0,1,3,2,1,2,1]  ->  输出：6\n输入：height = [4,2,0,3,2,5]              ->  输出：9",
    hint: "对撞双指针：left, right 放两端，同时维护 left_max 和 right_max。哪边最大高度更矮，哪边的水位就已经被短板锁死了——如果 height[left] < height[right]，先更新 left_max = max(left_max, height[left])，累加 left_max - height[left]，然后 left += 1；反之处理 right。",
    pitfalls: [
      "某一格能接的水 = min(左边最高柱, 右边最高柱) - 当前柱高。",
      "为什么 left_max < right_max 时能直接结算 left？因为 right 那边至少已经有一根柱子比 left_max 高了，所以 left 的瓶颈一定是 left_max！",
      "别忘了处理空数组：if not height: return 0。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def trap(height: list[int]) -> int:
    # 提示：对撞双指针 left, right + left_max, right_max，谁矮先算谁
    pass
`,
    code: `def trap(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    left_max = right_max = 0
    ans = 0
    while left < right:
        left_max = max(left_max, height[left])
        right_max = max(right_max, height[right])
        if left_max < right_max:
            ans += left_max - height[left]
            left += 1
        else:
            ans += right_max - height[right]
            right -= 1
    return ans`,
    testCode: `
def run_tests(ns):
    if "trap" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 trap(height)", "actual": "未找到函数", "error": "请不要修改函数名 trap"}]
    fn = ns["trap"]
    cases = [
        ([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], 6),
        ([4, 2, 0, 3, 2, 5], 9),
        ([1, 2], 0),
        ([], 0),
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
    id: "p29-find-all-anagrams",
    num: "29",
    title: "找到字符串中所有字母异位词（LeetCode 438）",
    topic: "滑动窗口",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定两个字符串 s 和 p，找到 s 中所有 p 的「字母异位词」的子串，返回这些子串的起始索引（顺序不限）。",
    example: '输入：s = "cbaebabacd", p = "abc"  ->  输出：[0, 6]\n输入：s = "abab", p = "ab"          ->  输出：[0, 1, 2]',
    hint: "定长滑动窗口（窗口长度固定为 len(p)）：用两个长度为 26 的计数数组 p_cnt 和 win_cnt 记录 a~z 频次。先统计前 len(p) 个字符，然后窗口每次右滑一格（右边进 s[i]，左边出 s[i - m]），如果 p_cnt == win_cnt 就把起点 i - m + 1 加进结果。",
    pitfalls: [
      "要先特判 if len(s) < len(p): return []，避免初始化前 m 个字符时下标越界。",
      "用长度为 26 的 list 比 Counter 每次比较更快，直接 p_cnt == win_cnt 就能比较两个窗口是否完全同构。",
      "右指针 i 滑入后、左指针 i - m 滑出后，当前窗口的起点下标是 i - m + 1。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)（26 个字母常数数组）",
    starter: `def find_anagrams(s: str, p: str) -> list[int]:
    # 提示：定长滑动窗口（长度 len(p)）+ 26 字母频次数组
    pass
`,
    code: `def find_anagrams(s: str, p: str) -> list[int]:
    n, m = len(s), len(p)
    if n < m:
        return []
    p_cnt = [0] * 26
    win_cnt = [0] * 26
    for i in range(m):
        p_cnt[ord(p[i]) - ord("a")] += 1
        win_cnt[ord(s[i]) - ord("a")] += 1

    res = [0] if p_cnt == win_cnt else []
    for i in range(m, n):
        win_cnt[ord(s[i]) - ord("a")] += 1
        win_cnt[ord(s[i - m]) - ord("a")] -= 1
        if p_cnt == win_cnt:
            res.append(i - m + 1)
    return res`,
    testCode: `
def run_tests(ns):
    if "find_anagrams" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 find_anagrams(s, p)", "actual": "未找到函数", "error": "请不要修改函数名 find_anagrams"}]
    fn = ns["find_anagrams"]
    cases = [
        ("cbaebabacd", "abc", [0, 6]),
        ("abab", "ab", [0, 1, 2]),
        ("a", "ab", []),
        ("baa", "aa", [1]),
    ]
    results = []
    for idx, (s, p, exp) in enumerate(cases, 1):
        try:
            got = fn(s, p)
            ok = isinstance(got, list) and sorted(got) == sorted(exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"s = {s!r}, p = {p!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"s = {s!r}, p = {p!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p30-sliding-window-maximum",
    num: "30",
    title: "滑动窗口最大值（LeetCode 239）",
    topic: "滑动窗口",
    difficulty: "困难",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个整数数组 nums，有一个大小为 k 的滑动窗口从数组最左侧移动到数组最右侧，每次只向右移动一位。返回滑动窗口中的最大值列表。",
    example: "输入：nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3  ->  输出：[3, 3, 5, 5, 6, 7]\n输入：nums = [1], k = 1                         ->  输出：[1]",
    hint: "单调递减双端队列 deque（里面存「下标」而不是值！）：① 新元素进来前，把队尾所有 <= 当前值的下标都 pop() 踢掉（它们永远不可能成为最大值了）；② 把当前下标 i append 进队尾；③ 如果队头下标 q[0] <= i - k（滑出窗口了），就 popleft() 踢掉；④ 从 i >= k - 1 开始，每步收集 nums[q[0]]。",
    pitfalls: [
      "队列里存的一定是「下标」而不是数值！这样才能用 q[0] <= i - k 判断队头是否已经滑出当前窗口。",
      "踢掉队尾较小数要用 while q and nums[q[-1]] <= nums[i]: q.pop()。",
      "不要每次窗口都调用 max(nums[i-k+1:i+1])，那是 O(nk) 会超时，单调队列才是面试要求的 O(n)。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(k)",
    starter: `from collections import deque

def max_sliding_window(nums: list[int], k: int) -> list[int]:
    # 提示：单调递减 deque 存下标，队头永远是当前窗口最大值的下标
    pass
`,
    code: `from collections import deque

def max_sliding_window(nums: list[int], k: int) -> list[int]:
    q = deque()
    res = []
    for i, num in enumerate(nums):
        while q and nums[q[-1]] <= num:
            q.pop()
        q.append(i)
        if q[0] <= i - k:
            q.popleft()
        if i >= k - 1:
            res.append(nums[q[0]])
    return res`,
    testCode: `
def run_tests(ns):
    if "max_sliding_window" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 max_sliding_window(nums, k)", "actual": "未找到函数", "error": "请不要修改函数名 max_sliding_window"}]
    fn = ns["max_sliding_window"]
    cases = [
        ([1, 3, -1, -3, 5, 3, 6, 7], 3, [3, 3, 5, 5, 6, 7]),
        ([1], 1, [1]),
        ([9, 11], 2, [11]),
        ([7, 2, 4], 2, [7, 4]),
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
    id: "p31-min-window-substring",
    num: "31",
    title: "最小覆盖子串（LeetCode 76）",
    topic: "滑动窗口",
    difficulty: "困难",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个字符串 s 和一个字符串 t。返回 s 中涵盖 t 所有字符的最小子串。如果 s 中不存在涵盖 t 所有字符的子串，则返回空字符串 \"\"。",
    example: '输入：s = "ADOBECODEBANC", t = "ABC"  ->  输出："BANC"\n输入：s = "a", t = "aa"              ->  输出：""',
    hint: "变长滑动窗口 + Counter 计数：用 need = Counter(t) 记录还需要哪些字符，valid 表示已经有几种字符凑够了数量。right 右移吃进字符；当 valid == len(need) 时，说明当前窗口已经覆盖 t，开始用 while 不断右移 left 收缩并尝试更新最短子串。",
    pitfalls: [
      "valid 统计的是「满足数量的字符种类数」，不是总字符数！只有当 window[c] == need[c] 时 valid += 1；左缩时只有当 window[d] == need[d] 即将掉下来时 valid -= 1。",
      "t 里可能有重复字符（比如 t = \"aa\"），所以必须用频次字典 Counter(t)，不能用 set(t)。",
      "更新最短答案时，先记录长度和起止位置，最后再切片返回，避免每次都在循环里切片。"
    ],
    timeComplexity: "O(m + n)",
    spaceComplexity: "O(字符集大小)",
    starter: `from collections import Counter, defaultdict

def min_window(s: str, t: str) -> str:
    # 提示：need = Counter(t)，right 扩张凑齐后，left 收缩找最短
    pass
`,
    code: `from collections import Counter, defaultdict

def min_window(s: str, t: str) -> str:
    if not t or len(s) < len(t):
        return ""
    need = Counter(t)
    window = defaultdict(int)
    valid = 0
    left = 0
    best_start, best_len = 0, float("inf")

    for right, ch in enumerate(s):
        if ch in need:
            window[ch] += 1
            if window[ch] == need[ch]:
                valid += 1

        while valid == len(need):
            if right - left + 1 < best_len:
                best_start = left
                best_len = right - left + 1
            out = s[left]
            left += 1
            if out in need:
                if window[out] == need[out]:
                    valid -= 1
                window[out] -= 1

    return "" if best_len == float("inf") else s[best_start : best_start + best_len]`,
    testCode: `
def run_tests(ns):
    if "min_window" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 min_window(s, t)", "actual": "未找到函数", "error": "请不要修改函数名 min_window"}]
    fn = ns["min_window"]
    cases = [
        ("ADOBECODEBANC", "ABC", "BANC"),
        ("a", "a", "a"),
        ("a", "aa", ""),
        ("ab", "b", "b"),
    ]
    results = []
    for idx, (s, t, exp) in enumerate(cases, 1):
        try:
            got = fn(s, t)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"s = {s!r}, t = {t!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"s = {s!r}, t = {t!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p32-rotate-array",
    num: "32",
    title: "轮转数组（LeetCode 189）",
    topic: "数组",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个整数数组 nums，将数组中的元素向右轮转 k 个位置（其中 k 是非负数；请原地修改 nums）。",
    example: "输入：nums = [1, 2, 3, 4, 5, 6, 7], k = 3  ->  原地变为：[5, 6, 7, 1, 2, 3, 4]",
    hint: "「三次反转法」O(1) 原地搞定！先把 k 对长度取模 k %= len(nums)。① 整体反转 [0, n-1]；② 反转前 k 个 [0, k-1]；③ 反转后 n-k 个 [k, n-1]。",
    pitfalls: [
      "k 可能大于数组长度 n！第一步一定要写 k %= n（且 n == 0 时直接 return）。",
      "题目要求原地修改，写 nums = nums[-k:] + nums[:-k] 只是改了局部变量不会生效；如果要用切片原地改，必须写 nums[:] = nums[-k:] + nums[:-k]（但这占 O(n) 空间，面试官更喜欢三次反转 O(1) 空间）。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def rotate_array(nums: list[int], k: int) -> None:
    # 提示：k %= len(nums)，然后「全体反转 -> 前 k 个反转 -> 后 n-k 个反转」
    pass
`,
    code: `def rotate_array(nums: list[int], k: int) -> None:
    n = len(nums)
    if n == 0:
        return
    k %= n

    def reverse(l: int, r: int) -> None:
        while l < r:
            nums[l], nums[r] = nums[r], nums[l]
            l += 1
            r -= 1

    reverse(0, n - 1)
    reverse(0, k - 1)
    reverse(k, n - 1)`,
    testCode: `
def run_tests(ns):
    if "rotate_array" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 rotate_array(nums, k)", "actual": "未找到函数", "error": "请不要修改函数名 rotate_array"}]
    fn = ns["rotate_array"]
    cases = [
        ([1, 2, 3, 4, 5, 6, 7], 3, [5, 6, 7, 1, 2, 3, 4]),
        ([-1, -100, 3, 99], 2, [3, 99, -1, -100]),
        ([1, 2], 5, [2, 1]),
        ([1], 0, [1]),
    ]
    results = []
    for idx, (raw, k, exp) in enumerate(cases, 1):
        try:
            nums = raw.copy()
            fn(nums, k)
            ok = (nums == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}, k = {k}", "expected": repr(exp), "actual": repr(nums), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}, k = {k}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p33-product-except-self",
    num: "33",
    title: "除自身以外数组的乘积（LeetCode 238）",
    topic: "数组",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个整数数组 nums，返回数组 answer，其中 answer[i] 等于 nums 中除 nums[i] 之外其余各元素的乘积。要求：不能使用除法，且在 O(n) 时间内完成。",
    example: "输入：nums = [1, 2, 3, 4]      ->  输出：[24, 12, 8, 6]\n输入：nums = [-1, 1, 0, -3, 3] ->  输出：[0, 0, 9, 0, 0]",
    hint: "「左前缀积 × 右后缀积」两趟搞定：第一趟从左到右，先让 ans[i] 存下标 i 左边所有数的乘积；第二趟从右到左，用变量 right 记录右边所有数的乘积，直接 ans[i] *= right 并更新 right *= nums[i]。",
    pitfalls: [
      "题目明确禁止使用除法（否则数组里有 0 时也很难直接除）。",
      "第一趟先赋值给 ans[i] = left，再乘上当前数 left *= nums[i]（别写反把 nums[i] 自己乘进去了）。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)（不计返回数组）",
    starter: `def product_except_self(nums: list[int]) -> list[int]:
    # 提示：第一趟算左边乘积存进 ans，第二趟从右往左乘上右边乘积
    pass
`,
    code: `def product_except_self(nums: list[int]) -> list[int]:
    n = len(nums)
    ans = [1] * n
    left = 1
    for i in range(n):
        ans[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        ans[i] *= right
        right *= nums[i]
    return ans`,
    testCode: `
def run_tests(ns):
    if "product_except_self" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 product_except_self(nums)", "actual": "未找到函数", "error": "请不要修改函数名 product_except_self"}]
    fn = ns["product_except_self"]
    cases = [
        ([1, 2, 3, 4], [24, 12, 8, 6]),
        ([-1, 1, 0, -3, 3], [0, 0, 9, 0, 0]),
        ([0, 0], [0, 0]),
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
    id: "p34-first-missing-positive",
    num: "34",
    title: "缺失的第一个正数（LeetCode 41）",
    topic: "数组",
    difficulty: "困难",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个未排序的整数数组 nums，请你找出其中没有出现的最小的正整数。要求时间复杂度为 O(n) 且只使用常数级别额外空间。",
    example: "输入：nums = [1, 2, 0]        ->  输出：3\n输入：nums = [3, 4, -1, 1]    ->  输出：2\n输入：nums = [7, 8, 9, 11]    ->  输出：1",
    hint: "「原地哈希归位」：长度为 n 的数组，答案一定在 1 ~ n + 1 之间。我们把数字 x（如果在 1 <= x <= n 范围内）不断交换到它该待的坑位 x - 1 上。全部归位后，从头扫一遍，第一个满足 nums[i] != i + 1 的位置，答案就是 i + 1。",
    pitfalls: [
      "while 交换条件必须包含 nums[nums[i] - 1] != nums[i]！否则遇到重复数字（比如 [1, 1]）会无限交换死循环。",
      "Python 同时交换两个带下标嵌套的元素时小心求值顺序！写成 a = nums[i] - 1; nums[i], nums[a] = nums[a], nums[i]（别直接写 nums[i], nums[nums[i] - 1] = ...）。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def first_missing_positive(nums: list[int]) -> int:
    # 提示：把 1..n 的数原地交换放到下标 num - 1 的位置，再找第一个不匹配的位置
    pass
`,
    code: `def first_missing_positive(nums: list[int]) -> int:
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            target_idx = nums[i] - 1
            nums[i], nums[target_idx] = nums[target_idx], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1`,
    testCode: `
def run_tests(ns):
    if "first_missing_positive" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 first_missing_positive(nums)", "actual": "未找到函数", "error": "请不要修改函数名 first_missing_positive"}]
    fn = ns["first_missing_positive"]
    cases = [
        ([1, 2, 0], 3),
        ([3, 4, -1, 1], 2),
        ([7, 8, 9, 11, 12], 1),
        ([1, 1], 2),
        ([1, 2, 3], 4),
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
    id: "p35-set-matrix-zeroes",
    num: "35",
    title: "矩阵置零（LeetCode 73）",
    topic: "矩阵",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个 m × n 的矩阵，如果一个元素为 0，则将其所在行和列的所有元素都设为 0。请使用原地算法（直接修改 matrix，不需要返回值）。",
    example: "输入：matrix = [[1,1,1],[1,0,1],[1,1,1]]\n输出：[[1,0,1],[0,0,0],[1,0,1]]",
    hint: "最直观写法：第一遍扫描用两个集合 zero_rows = set()、zero_cols = set() 记下出现过 0 的行号和列号；第二遍遍历矩阵，只要 r in zero_rows or c in zero_cols 就置 0。（进阶 O(1) 空间可用首行首列做标记）",
    pitfalls: [
      "千万不能一边扫描一边直接把整行整列改成 0！否则后面扫到新改出来的 0 会产生连锁反应，把整个矩阵全清零。",
      "题目要求原地修改 matrix，不需要 return。"
    ],
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(m + n)（用首行首列标记可到 O(1)）",
    starter: `def set_zeroes(matrix: list[list[int]]) -> None:
    # 提示：先用两个 set 记录哪些行和哪些列有 0，再统一置零（原地修改，不用 return）
    pass
`,
    code: `def set_zeroes(matrix: list[list[int]]) -> None:
    rows, cols = len(matrix), len(matrix[0])
    zero_rows, zero_cols = set(), set()
    for r in range(rows):
        for c in range(cols):
            if matrix[r][c] == 0:
                zero_rows.add(r)
                zero_cols.add(c)
    for r in range(rows):
        for c in range(cols):
            if r in zero_rows or c in zero_cols:
                matrix[r][c] = 0`,
    testCode: `
def run_tests(ns):
    if "set_zeroes" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 set_zeroes(matrix)", "actual": "未找到函数", "error": "请不要修改函数名 set_zeroes"}]
    fn = ns["set_zeroes"]
    cases = [
        ([[1, 1, 1], [1, 0, 1], [1, 1, 1]], [[1, 0, 1], [0, 0, 0], [1, 0, 1]]),
        ([[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]], [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            mat = [r.copy() for r in raw]
            fn(mat)
            ok = (mat == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"matrix = {raw}", "expected": repr(exp), "actual": repr(mat), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"matrix = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p36-rotate-image",
    num: "36",
    title: "旋转图像（LeetCode 48）",
    topic: "矩阵",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个 n × n 的二维矩阵 matrix 表示一个图像。请你将图像顺时针旋转 90 度（必须原地旋转修改 matrix，不能另开一个二维矩阵）。",
    example: "输入：matrix = [[1,2,3],[4,5,6],[7,8,9]]\n输出：[[7,4,1],[8,5,2],[9,6,3]]",
    hint: "顺时针旋转 90° 的绝招：「先按主对角线转置（matrix[i][j] 和 matrix[j][i] 互换），再把每一行左右翻转（row.reverse()）」！好写到绝对不会错。",
    pitfalls: [
      "做转置的内层循环 j 一定要从 i + 1 开始（for j in range(i + 1, n):），如果从 0 开始会换过去又换回来，等于白换！",
      "记不住顺序时拿 2×2 矩阵 [[1,2],[3,4]] 划两笔验证：转置变 [[1,3],[2,4]] -> 每行反转变 [[3,1],[4,2]]，正好顺时针 90°！"
    ],
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    starter: `def rotate_image(matrix: list[list[int]]) -> None:
    # 提示：先转置（matrix[i][j] <-> matrix[j][i]），再把每一行左右翻转（原地修改）
    pass
`,
    code: `def rotate_image(matrix: list[list[int]]) -> None:
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()`,
    testCode: `
def run_tests(ns):
    if "rotate_image" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 rotate_image(matrix)", "actual": "未找到函数", "error": "请不要修改函数名 rotate_image"}]
    fn = ns["rotate_image"]
    cases = [
        ([[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[7, 4, 1], [8, 5, 2], [9, 6, 3]]),
        ([[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]], [[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]),
        ([[1]], [[1]]),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            mat = [r.copy() for r in raw]
            fn(mat)
            ok = (mat == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"matrix = {raw}", "expected": repr(exp), "actual": repr(mat), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"matrix = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p37-search-2d-matrix-ii",
    num: "37",
    title: "搜索二维矩阵 II（LeetCode 240）",
    topic: "矩阵",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "编写一个高效算法来搜索 m × n 矩阵 matrix 中的一个目标值 target。该矩阵每行从左到右升序排列，每列从上到下升序排列。",
    example: "输入：matrix = [[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]], target = 5  ->  输出：True\n输入：target = 20  ->  输出：False",
    hint: "「Z 字形查找（从右上角出发）」：站在右上角 (r = 0, c = cols - 1)！当前值比 target 大说明整列都大了，c -= 1 往左走；当前值比 target 小说明这一行左边全比它小，r += 1 往下走；相等直接返回 True。",
    pitfalls: [
      "不能从左上角 (0, 0) 出发！因为往右和往下都是变大，分不清该往哪边走；必须选「右上角」或「左下角」才能形成一增一减的二叉搜索视角。",
      "记得判断空矩阵 if not matrix or not matrix[0]: return False。"
    ],
    timeComplexity: "O(m + n)",
    spaceComplexity: "O(1)",
    starter: `def search_matrix_ii(matrix: list[list[int]], target: int) -> bool:
    # 提示：从右上角 (0, cols - 1) 出发，大了往左 (c -= 1)，小了往下 (r += 1)
    pass
`,
    code: `def search_matrix_ii(matrix: list[list[int]], target: int) -> bool:
    if not matrix or not matrix[0]:
        return False
    rows, cols = len(matrix), len(matrix[0])
    r, c = 0, cols - 1
    while r < rows and c >= 0:
        if matrix[r][c] == target:
            return True
        elif matrix[r][c] > target:
            c -= 1
        else:
            r += 1
    return False`,
    testCode: `
def run_tests(ns):
    if "search_matrix_ii" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 search_matrix_ii(matrix, target)", "actual": "未找到函数", "error": "请不要修改函数名 search_matrix_ii"}]
    fn = ns["search_matrix_ii"]
    mat = [[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]]
    cases = [
        (mat, 5, True),
        (mat, 20, False),
        ([[1]], 1, True),
        ([[-5]], -10, False),
    ]
    results = []
    for idx, (m, t, exp) in enumerate(cases, 1):
        try:
            got = fn([row.copy() for row in m], t)
            ok = (got is exp) or (got == exp and isinstance(got, bool))
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"target = {t}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"target = {t}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p38-rotting-oranges",
    num: "38",
    title: "腐烂的橘子（LeetCode 994）",
    topic: "网格搜索",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "在给定的 m × n 网格 grid 中，每个单元格可以是：0 代表空，1 代表新鲜橘子，2 代表腐烂的橘子。每分钟，腐烂橘子上下左右相邻的新鲜橘子都会腐烂。返回直到没有新鲜橘子为止的最少分钟数；如果不可能全腐烂，返回 -1。",
    example: "输入：grid = [[2,1,1],[1,1,0],[0,1,1]]  ->  输出：4\n输入：grid = [[2,1,1],[0,1,1],[1,0,1]]  ->  输出：-1（左下角永远烂不到）\n输入：grid = [[0,2]]                    ->  输出：0",
    hint: "多源 BFS（用 deque）：先遍历一遍网格，把所有初始腐烂橘子 (r, c) 全放进队列 q，同时统计新鲜橘子总数 fresh。然后按层扩散（每层代表 1 分钟）：只要 while q and fresh > 0: 就弹出这一整层，把周围的 1 改成 2、fresh -= 1 并入队，minutes += 1。",
    pitfalls: [
      "循环条件一定要写 while q and fresh > 0:！如果写成 while q:，最后一批橘子烂完后队列里还留着它们，会多空转 1 分钟！",
      "如果一开始就没有新鲜橘子（fresh == 0），直接返回 0。"
    ],
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(m * n)",
    starter: `from collections import deque

def oranges_rotting(grid: list[list[int]]) -> int:
    # 提示：多源 BFS，先把所有 2 入队、统计 fresh，按层扩散 while q and fresh > 0
    pass
`,
    code: `from collections import deque

def oranges_rotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    q = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                q.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    while q and fresh > 0:
        minutes += 1
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
    return minutes if fresh == 0 else -1`,
    testCode: `
def run_tests(ns):
    if "oranges_rotting" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 oranges_rotting(grid)", "actual": "未找到函数", "error": "请不要修改函数名 oranges_rotting"}]
    fn = ns["oranges_rotting"]
    cases = [
        ([[2, 1, 1], [1, 1, 0], [0, 1, 1]], 4),
        ([[2, 1, 1], [0, 1, 1], [1, 0, 1]], -1),
        ([[0, 2]], 0),
        ([[0]], 0),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn([r.copy() for r in raw])
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"grid = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"grid = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p39-course-schedule",
    num: "39",
    title: "课程表（LeetCode 207）",
    topic: "图论",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "你这个学期必须选修 numCourses 门课程（编号 0 到 numCourses - 1）。在选修某些课程之前需要一些先修课程，prerequisites[i] = [a, b] 表示想学 a 必须先学 b。判断是否可能完成所有课程的学习？（即有向图判环 / 拓扑排序）",
    example: "输入：numCourses = 2, prerequisites = [[1, 0]]          ->  输出：True\n输入：numCourses = 2, prerequisites = [[1, 0], [0, 1]]  ->  输出：False（互相依赖成环）",
    hint: "拓扑排序（Kahn 算法 / BFS）：统计每门课的入度 indegree（有几门前置课）并建邻接表 adj[b].append(a)。先把所有入度为 0 的课放进 deque；每次弹出学完一门，把依赖它的后续课程入度减 1，若入度变成 0 就入队。最后看学完的课程数是否等于 numCourses。",
    pitfalls: [
      "注意依赖方向！[a, b] 表示「先学 b 再学 a」，所以边是 b -> a，入度加在 a 上（indegree[a] += 1）。",
      "只要图里有环，环上的节点入度永远减不到 0，最后 finished 就会小于 numCourses，自然返回 False。"
    ],
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V + E)",
    starter: `from collections import deque

def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    # 提示：拓扑排序（统计入度 indegree + 邻接表 adj + deque），把入度为 0 的课先入队
    pass
`,
    code: `from collections import deque

def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    indegree = [0] * num_courses
    adj = [[] for _ in range(num_courses)]
    for course, pre in prerequisites:
        adj[pre].append(course)
        indegree[course] += 1

    q = deque(i for i in range(num_courses) if indegree[i] == 0)
    finished = 0
    while q:
        cur = q.popleft()
        finished += 1
        for nxt in adj[cur]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                q.append(nxt)
    return finished == num_courses`,
    testCode: `
def run_tests(ns):
    if "can_finish" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 can_finish(num_courses, prerequisites)", "actual": "未找到函数", "error": "请不要修改函数名 can_finish"}]
    fn = ns["can_finish"]
    cases = [
        (2, [[1, 0]], True),
        (2, [[1, 0], [0, 1]], False),
        (4, [[1, 0], [2, 0], [3, 1], [3, 2]], True),
        (1, [], True),
    ]
    results = []
    for idx, (n, pre, exp) in enumerate(cases, 1):
        try:
            got = fn(n, [p.copy() for p in pre])
            ok = (got is exp) or (got == exp and isinstance(got, bool))
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"num_courses = {n}, prerequisites = {pre}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"num_courses = {n}, prerequisites = {pre}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p40-implement-trie",
    num: "40",
    title: "实现 Trie 前缀树（LeetCode 208）",
    topic: "图论",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "实现一个 Trie（字典树 / 前缀树），支持三个方法：insert(word) 插入单词、search(word) 判断完整单词是否存在、startsWith(prefix) 判断是否有以 prefix 为前缀的单词（工程搜索补全常用结构）。",
    example: 'trie = Trie(); trie.insert("apple")\ntrie.search("apple")     -> True\ntrie.search("app")       -> False\ntrie.startsWith("app")   -> True\ntrie.insert("app"); trie.search("app") -> True',
    hint: "Python 用嵌套字典实现 Trie 极其简单：每个节点用字典（比如 self.root = {}），用特殊键 \"#\" 标记单词结束！insert 顺着字符往下走没有就建 {}，最后 node[\"#\"] = True；search 要走到末尾且 \"#\" in node；startsWith 只要能顺利走到末尾就返回 True。",
    pitfalls: [
      "search 和 startsWith 最大的区别：search(\"app\") 即使前面插入过 \"apple\" 也必须返回 False，因为没有结束标记 \"#\"。",
      "注意方法名大小写严格匹配：insert、search、startsWith。"
    ],
    timeComplexity: "单次操作 O(L)（L 为单词长度）",
    spaceComplexity: "O(总字符数)",
    starter: `class Trie:
    def __init__(self):
        pass

    def insert(self, word: str) -> None:
        pass

    def search(self, word: str) -> bool:
        pass

    def startsWith(self, prefix: str) -> bool:
        pass
`,
    code: `class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node:
                node[ch] = {}
            node = node[ch]
        node["#"] = True

    def search(self, word: str) -> bool:
        node = self._find(word)
        return node is not None and "#" in node

    def startsWith(self, prefix: str) -> bool:
        return self._find(prefix) is not None

    def _find(self, s: str):
        node = self.root
        for ch in s:
            if ch not in node:
                return None
            node = node[ch]
        return node`,
    testCode: `
def run_tests(ns):
    if "Trie" not in ns:
        return [{"name": "类检查", "passed": False, "input": "-", "expected": "定义 class Trie", "actual": "未找到 Trie 类", "error": "请不要修改类名 Trie"}]
    TrieCls = ns["Trie"]
    try:
        t = TrieCls()
        t.insert("apple")
        checks = [
            ("search('apple')", t.search("apple"), True),
            ("search('app') 插入前", t.search("app"), False),
            ("startsWith('app')", t.startsWith("app"), True),
        ]
        t.insert("app")
        checks.append(("search('app') 插入后", t.search("app"), True))
        checks.append(("startsWith('apl')", t.startsWith("apl"), False))
        return [
            {"name": name, "passed": got == exp, "input": name, "expected": repr(exp), "actual": repr(got), "error": None}
            for name, got, exp in checks
        ]
    except Exception as e:
        return [{"name": "运行检查", "passed": False, "input": "Trie 操作序列", "expected": "正常执行", "actual": "运行报错", "error": f"{type(e).__name__}: {e}"}]
`
  },
  {
    id: "p41-subsets",
    num: "41",
    title: "子集（LeetCode 78）",
    topic: "回溯",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个整数数组 nums，数组中的元素互不相同。返回该数组所有可能的子集（幂集），不能包含重复的子集。",
    example: "输入：nums = [1, 2, 3]  ->  输出：[[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]\n输入：nums = [0]        ->  输出：[[], [0]]",
    hint: "回溯按 start 下标往后选：每次进入 backtrack(start) 都先收集当前路径 res.append(path.copy())（因为每个节点本身就是一个合法子集！），然后 for i in range(start, len(nums)): 选 nums[i]、递归 backtrack(i + 1)、再 path.pop()。",
    pitfalls: [
      "和全排列不一样，子集为了避免 [1, 2] 和 [2, 1] 重复，必须传一个 start 参数，下一层从 i + 1 开始往后挑。",
      "存进结果时一定要写 path.copy()！"
    ],
    timeComplexity: "O(n * 2ⁿ)",
    spaceComplexity: "O(n)",
    starter: `def subsets(nums: list[int]) -> list[list[int]]:
    # 提示：回溯 backtrack(start)，每次进来先 res.append(path.copy())，再从 start 往后选
    pass
`,
    code: `def subsets(nums: list[int]) -> list[list[int]]:
    res = []
    path = []

    def backtrack(start: int) -> None:
        res.append(path.copy())
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return res`,
    testCode: `
def run_tests(ns):
    if "subsets" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 subsets(nums)", "actual": "未找到函数", "error": "请不要修改函数名 subsets"}]
    fn = ns["subsets"]
    cases = [
        ([1, 2, 3], [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]),
        ([0], [[], [0]]),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            norm_got = sorted(sorted(x) for x in got)
            norm_exp = sorted(sorted(x) for x in exp)
            ok = (norm_got == norm_exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p42-letter-combinations",
    num: "42",
    title: "电话号码的字母组合（LeetCode 17）",
    topic: "回溯",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个仅包含数字 2-9 的字符串 digits，返回所有它能表示的九宫格字母组合（2->abc, 3->def, 4->ghi, 5->jkl, 6->mno, 7->pqrs, 8->tuv, 9->wxyz）。",
    example: '输入：digits = "23"  ->  输出：["ad","ae","af","bd","be","bf","cd","ce","cf"]\n输入：digits = ""    ->  输出：[]',
    hint: "准备一个映射字典 phone = {'2':'abc', ...}，回溯函数 backtrack(idx, path)：当 idx == len(digits) 时把 \"\".join(path) 加入结果；否则遍历 phone[digits[idx]] 里的每个字母，append -> 递归 idx + 1 -> pop。",
    pitfalls: [
      "如果输入 digits == \"\"，必须直接返回 []（不能返回 [\"\"]！）。",
      "每一层只负责 digits[idx] 这一个数字对应的字母列表，所以不需要像子集那样再用外层循环。"
    ],
    timeComplexity: "O(3ᵐ * 4ⁿ)",
    spaceComplexity: "O(m + n)",
    starter: `def letter_combinations(digits: str) -> list[str]:
    # 提示：先判断 if not digits: return []，再用字典映射 + 回溯拼接
    pass
`,
    code: `def letter_combinations(digits: str) -> list[str]:
    if not digits:
        return []
    phone = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
    }
    res = []
    path = []

    def backtrack(idx: int) -> None:
        if idx == len(digits):
            res.append("".join(path))
            return
        for ch in phone[digits[idx]]:
            path.append(ch)
            backtrack(idx + 1)
            path.pop()

    backtrack(0)
    return res`,
    testCode: `
def run_tests(ns):
    if "letter_combinations" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 letter_combinations(digits)", "actual": "未找到函数", "error": "请不要修改函数名 letter_combinations"}]
    fn = ns["letter_combinations"]
    cases = [
        ("23", ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]),
        ("", []),
        ("2", ["a", "b", "c"]),
    ]
    results = []
    for idx, (d, exp) in enumerate(cases, 1):
        try:
            got = fn(d)
            ok = isinstance(got, list) and sorted(got) == sorted(exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"digits = {d!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"digits = {d!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p43-combination-sum",
    num: "43",
    title: "组合总和（LeetCode 39）",
    topic: "回溯",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个无重复元素的整数数组 candidates 和一个目标整数 target，找出 candidates 中可以使数字和为目标数 target 的所有不同组合（同一个数字可以无限制重复被选取）。",
    example: "输入：candidates = [2, 3, 6, 7], target = 7  ->  输出：[[2, 2, 3], [7]]\n输入：candidates = [2, 3, 5], target = 8     ->  输出：[[2, 2, 2, 2], [2, 3, 3], [3, 5]]",
    hint: "回溯 backtrack(start, remain)：如果 remain == 0 就把 path.copy() 记入结果；如果 remain < 0 直接 return。因为数字可重复选，递归下一层传入 backtrack(i, remain - candidates[i])（注意传的是 i 而不是 i + 1，防止出现 [2,3,2] 和 [2,2,3] 这种重复组合）。",
    pitfalls: [
      "为什么传 i 而不是从 0 开始？从 0 开始会把 [2, 2, 3] 和 [2, 3, 2] 算成两个组合；传 i 允许重复选自己，同时不回头选前面的数！",
      "如果先 candidates.sort()，当 candidates[i] > remain 时可以直接 break 剪枝。"
    ],
    timeComplexity: "O(S)（S 为所有可行解长度之和）",
    spaceComplexity: "O(target)",
    starter: `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    # 提示：backtrack(start, remain)，下一层传 i（允许重复选当前数，但不回头）
    pass
`,
    code: `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    res = []
    path = []

    def backtrack(start: int, remain: int) -> None:
        if remain == 0:
            res.append(path.copy())
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remain:
                break
            path.append(candidates[i])
            backtrack(i, remain - candidates[i])
            path.pop()

    backtrack(0, target)
    return res`,
    testCode: `
def run_tests(ns):
    if "combination_sum" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 combination_sum(candidates, target)", "actual": "未找到函数", "error": "请不要修改函数名 combination_sum"}]
    fn = ns["combination_sum"]
    cases = [
        ([2, 3, 6, 7], 7, [[2, 2, 3], [7]]),
        ([2, 3, 5], 8, [[2, 2, 2, 2], [2, 3, 3], [3, 5]]),
        ([2], 1, []),
    ]
    results = []
    for idx, (cand, t, exp) in enumerate(cases, 1):
        try:
            got = fn(cand.copy(), t)
            norm_got = sorted(sorted(x) for x in got)
            norm_exp = sorted(sorted(x) for x in exp)
            ok = (norm_got == norm_exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"candidates = {cand}, target = {t}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"candidates = {cand}, target = {t}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p44-generate-parentheses",
    num: "44",
    title: "括号生成（LeetCode 22）",
    topic: "回溯",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "数字 n 代表生成括号的对数，请你设计一个函数，用于能够生成所有可能的并且「有效的」括号组合。",
    example: '输入：n = 3  ->  输出：["((()))", "(()())", "(())()", "()(())", "()()()"]\n输入：n = 1  ->  输出：["()"]',
    hint: "带两条合法性剪枝的回溯：用 left 记已放左括号数，right 记已放右括号数。① 只要 left < n，就可以放左括号 '('；② 只要 right < left（左括号比右括号多），就可以放右括号 ')'；当字符串长度达到 2 * n 就收集答案。",
    pitfalls: [
      "能放右括号的条件是 right < left（不是 right < n！），这样能保证永远不会出现 \")(\" 这种非法前缀。",
      "直接把字符串 s + '(' 传进递归参数，甚至不用手动 path.pop()。"
    ],
    timeComplexity: "O(4ⁿ / √n)",
    spaceComplexity: "O(n)",
    starter: `def generate_parenthesis(n: int) -> list[str]:
    # 提示：left < n 可放 '('，right < left 可放 ')'
    pass
`,
    code: `def generate_parenthesis(n: int) -> list[str]:
    res = []

    def backtrack(s: str, left: int, right: int) -> None:
        if len(s) == 2 * n:
            res.append(s)
            return
        if left < n:
            backtrack(s + "(", left + 1, right)
        if right < left:
            backtrack(s + ")", left, right + 1)

    backtrack("", 0, 0)
    return res`,
    testCode: `
def run_tests(ns):
    if "generate_parenthesis" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 generate_parenthesis(n)", "actual": "未找到函数", "error": "请不要修改函数名 generate_parenthesis"}]
    fn = ns["generate_parenthesis"]
    cases = [
        (3, ["((()))", "(()())", "(())()", "()(())", "()()()"]),
        (1, ["()"]),
    ]
    results = []
    for idx, (n, exp) in enumerate(cases, 1):
        try:
            got = fn(n)
            ok = isinstance(got, list) and sorted(got) == sorted(exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"n = {n}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"n = {n}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p45-word-search",
    num: "45",
    title: "单词搜索（LeetCode 79）",
    topic: "回溯",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个 m × n 二维字符网格 board 和一个字符串单词 word。如果 word 存在于网格中，返回 True；否则返回 False（字母必须按上下左右相邻顺序连续构成，同一单元格内的字母不允许被重复使用）。",
    example: '输入：board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"  ->  输出：True\n输入：word = "ABCB"  ->  输出：False',
    hint: "二维网格 DFS 回溯：遍历每个格子当起点，进入 dfs(r, c, k)（表示匹配 word[k]）。如果越界或 board[r][c] != word[k] 返回 False；如果 k == len(word) - 1 返回 True。先把当前格子临时改成 '#' 占位，向四个方向递归 k + 1，回来后一定恢复成原来的字符 board[r][c] = tmp！",
    pitfalls: [
      "和「岛屿数量」最大的区别：岛屿数量沉下去不用恢复；单词搜索如果这条路走不通，必须「撤销标记」（恢复原字符），否则别的路径经过这个格子就用不了了！",
      "找到一个可行解立刻 return True，不用把所有分支全跑完。"
    ],
    timeComplexity: "O(m * n * 3^L)（L 为单词长度）",
    spaceComplexity: "O(L)",
    starter: `def exist(board: list[list[str]], word: str) -> bool:
    # 提示：DFS + 回溯，访问时临时把格子改成 '#'，递归回来再恢复原字符
    pass
`,
    code: `def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])

    def dfs(r: int, c: int, k: int) -> bool:
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[k]:
            return False
        if k == len(word) - 1:
            return True
        tmp = board[r][c]
        board[r][c] = "#"
        found = (
            dfs(r + 1, c, k + 1)
            or dfs(r - 1, c, k + 1)
            or dfs(r, c + 1, k + 1)
            or dfs(r, c - 1, k + 1)
        )
        board[r][c] = tmp
        return found

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False`,
    testCode: `
def run_tests(ns):
    if "exist" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 exist(board, word)", "actual": "未找到函数", "error": "请不要修改函数名 exist"}]
    fn = ns["exist"]
    board = [["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]]
    cases = [
        (board, "ABCCED", True),
        (board, "SEE", True),
        (board, "ABCB", False),
        ([["a"]], "a", True),
    ]
    results = []
    for idx, (b, w, exp) in enumerate(cases, 1):
        try:
            got = fn([row.copy() for row in b], w)
            ok = (got is exp) or (got == exp and isinstance(got, bool))
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"word = {w!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"word = {w!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p46-palindrome-partitioning",
    num: "46",
    title: "分割回文串（LeetCode 131）",
    topic: "回溯",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个字符串 s，请你将 s 分割成一些子串，使每个子串都是回文串。返回 s 所有可能的分割方案。",
    example: '输入：s = "aab"  ->  输出：[["a", "a", "b"], ["aa", "b"]]\n输入：s = "a"    ->  输出：[["a"]]',
    hint: "回溯切割：backtrack(start) 表示从下标 start 开始切剩下的字符串。枚举切分终点 end 从 start 到 len(s) - 1，取出子串 sub = s[start : end + 1]，只有当 sub == sub[::-1]（是回文！）时，才 append 进 path 并递归 backtrack(end + 1)，回来再 pop。",
    pitfalls: [
      "切片右端点是开区间，所以取 [start..end] 要写 s[start : end + 1]，下一层起点传 end + 1。",
      "存结果时一定要写 path.copy()！"
    ],
    timeComplexity: "O(n * 2ⁿ)",
    spaceComplexity: "O(n)",
    starter: `def partition(s: str) -> list[list[str]]:
    # 提示：backtrack(start) 枚举终点 end，若 s[start:end+1] 是回文就切下来继续递归
    pass
`,
    code: `def partition(s: str) -> list[list[str]]:
    res = []
    path = []

    def backtrack(start: int) -> None:
        if start == len(s):
            res.append(path.copy())
            return
        for end in range(start, len(s)):
            sub = s[start : end + 1]
            if sub == sub[::-1]:
                path.append(sub)
                backtrack(end + 1)
                path.pop()

    backtrack(0)
    return res`,
    testCode: `
def run_tests(ns):
    if "partition" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 partition(s)", "actual": "未找到函数", "error": "请不要修改函数名 partition"}]
    fn = ns["partition"]
    cases = [
        ("aab", [["a", "a", "b"], ["aa", "b"]]),
        ("a", [["a"]]),
        ("efe", [["e", "f", "e"], ["efe"]]),
    ]
    results = []
    for idx, (s, exp) in enumerate(cases, 1):
        try:
            got = fn(s)
            ok = isinstance(got, list) and sorted(got) == sorted(exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"s = {s!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"s = {s!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p47-n-queens",
    num: "47",
    title: "N 皇后（LeetCode 51）",
    topic: "回溯",
    difficulty: "困难",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "按照国际象棋规则，皇后可以攻击同一行、同一列或同一斜线上的棋子。给你一个整数 n，返回所有不同的 n 皇后问题解决方案（'Q' 代表皇后，'.' 代表空位）。",
    example: '输入：n = 4\n输出：[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]',
    hint: "按行回溯（第 r 行只放 1 个皇后，天然不会同行冲突）+ 三个 set 秒查冲突！用 cols、diag1（r - c 相同的主对角线）、diag2（r + c 相同的副对角线）记录已占用的列和两条斜线，试探每一列 c 即可。",
    pitfalls: [
      "数学规律超好用：同一条主对角线（左上->右下）所有格子满足 r - c 相等；同一条副对角线（右上->左下）满足 r + c 相等！用两个 set 就能 O(1) 判冲突。",
      "撤销选择时别忘了同时从 cols、diag1、diag2 和 board 四个地方移除/恢复。"
    ],
    timeComplexity: "O(n!)",
    spaceComplexity: "O(n)",
    starter: `def solve_n_queens(n: int) -> list[list[str]]:
    # 提示：按行放皇后，用 cols / diag1(r-c) / diag2(r+c) 三个 set 判重
    pass
`,
    code: `def solve_n_queens(n: int) -> list[list[str]]:
    res = []
    board = [["."] * n for _ in range(n)]
    cols, diag1, diag2 = set(), set(), set()

    def backtrack(r: int) -> None:
        if r == n:
            res.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2:
                continue
            cols.add(c)
            diag1.add(r - c)
            diag2.add(r + c)
            board[r][c] = "Q"
            backtrack(r + 1)
            board[r][c] = "."
            cols.remove(c)
            diag1.remove(r - c)
            diag2.remove(r + c)

    backtrack(0)
    return res`,
    testCode: `
def run_tests(ns):
    if "solve_n_queens" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 solve_n_queens(n)", "actual": "未找到函数", "error": "请不要修改函数名 solve_n_queens"}]
    fn = ns["solve_n_queens"]
    cases = [
        (4, [[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]]),
        (1, [["Q"]]),
        (2, []),
    ]
    results = []
    for idx, (n, exp) in enumerate(cases, 1):
        try:
            got = fn(n)
            ok = isinstance(got, list) and sorted(got) == sorted(exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"n = {n}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"n = {n}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p48-search-insert-position",
    num: "48",
    title: "搜索插入位置（LeetCode 35）",
    topic: "二分查找",
    difficulty: "简单",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个排序数组和一个目标值，在数组中找到目标值并返回其索引。如果目标值不存在于数组中，返回它将会被按顺序插入的位置（要求 O(log n)）。",
    example: "输入：nums = [1, 3, 5, 6], target = 5  ->  输出：2\n输入：nums = [1, 3, 5, 6], target = 2  ->  输出：1\n输入：nums = [1, 3, 5, 6], target = 7  ->  输出：4",
    hint: "标准闭区间二分模板 [left, right]！如果没找到直接跳出 while left <= right: 循环时，left 停留的位置正好就是「第一个 >= target 的位置」，直接 return left！",
    pitfalls: [
      "为什么没找到时可以直接 return left？因为循环结束时 left == right + 1，且所有 left 左边的数都 < target，right 右边的数都 >= target，所以 left 刚好就是插入下标。"
    ],
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    starter: `def search_insert(nums: list[int], target: int) -> int:
    # 提示：标准二分查找，没找到时直接返回 left
    pass
`,
    code: `def search_insert(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return left`,
    testCode: `
def run_tests(ns):
    if "search_insert" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 search_insert(nums, target)", "actual": "未找到函数", "error": "请不要修改函数名 search_insert"}]
    fn = ns["search_insert"]
    cases = [
        ([1, 3, 5, 6], 5, 2),
        ([1, 3, 5, 6], 2, 1),
        ([1, 3, 5, 6], 7, 4),
        ([1, 3, 5, 6], 0, 0),
    ]
    results = []
    for idx, (raw, t, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy(), t)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}, target = {t}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}, target = {t}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p49-search-2d-matrix",
    num: "49",
    title: "搜索二维矩阵（LeetCode 74）",
    topic: "二分查找",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个满足下述两条属性的 m × n 整数矩阵：每行中的整数从左到右按非严格递增顺序排列；每行的第一个整数大于前一行的最后一个整数。判断 target 是否在矩阵中（要求 O(log(m * n))）。",
    example: "输入：matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3   ->  输出：True\n输入：target = 13  ->  输出：False",
    hint: "把 m × n 二维矩阵看成一条拉直的长度为 m * n 的有序一维数组！一维下标 mid 对应二维坐标：行号 r = mid // cols，列号 c = mid % cols（注意都是除以列数 cols！），直接套标准二分模板。",
    pitfalls: [
      "坐标转换最容易写反的坑：r = mid // cols, c = mid % cols，两个分母都是「列数 cols」，不是行数 rows！",
      "记得判断空矩阵 if not matrix or not matrix[0]: return False。"
    ],
    timeComplexity: "O(log(m * n))",
    spaceComplexity: "O(1)",
    starter: `def search_matrix(matrix: list[list[int]], target: int) -> bool:
    # 提示：拉直成一维二分 [0, m*n - 1]，坐标转换 r = mid // cols, c = mid % cols
    pass
`,
    code: `def search_matrix(matrix: list[list[int]], target: int) -> bool:
    if not matrix or not matrix[0]:
        return False
    rows, cols = len(matrix), len(matrix[0])
    left, right = 0, rows * cols - 1
    while left <= right:
        mid = (left + right) // 2
        val = matrix[mid // cols][mid % cols]
        if val == target:
            return True
        elif val < target:
            left = mid + 1
        else:
            right = mid - 1
    return False`,
    testCode: `
def run_tests(ns):
    if "search_matrix" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 search_matrix(matrix, target)", "actual": "未找到函数", "error": "请不要修改函数名 search_matrix"}]
    fn = ns["search_matrix"]
    mat = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]
    cases = [
        (mat, 3, True),
        (mat, 13, False),
        ([[1]], 1, True),
        ([[1, 3]], 3, True),
    ]
    results = []
    for idx, (m, t, exp) in enumerate(cases, 1):
        try:
            got = fn([r.copy() for r in m], t)
            ok = (got is exp) or (got == exp and isinstance(got, bool))
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"target = {t}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"target = {t}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p50-search-range",
    num: "50",
    title: "在排序数组中查找元素的第一个和最后一个位置（LC 34）",
    topic: "二分查找",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个按照非递减顺序排列的整数数组 nums 和一个目标值 target。请你找出给定目标值在数组中的开始位置和结束位置。如果数组中不存在目标值，返回 [-1, -1]（要求 O(log n)；快手/字节高频）。",
    example: "输入：nums = [5, 7, 7, 8, 8, 10], target = 8  ->  输出：[3, 4]\n输入：nums = [5, 7, 7, 8, 8, 10], target = 6  ->  输出：[-1, -1]",
    hint: "把「找第一个 >= x 的下标」写成万能辅助函数 lower_bound(x)！找起点就是 start = lower_bound(target)；找终点就是 lower_bound(target + 1) - 1！如果 start == len(nums) 或 nums[start] != target 说明不存在，返回 [-1, -1]。",
    pitfalls: [
      "写一个 lower_bound(x) 复用两次比自己手写两套左右边界二分不容易出错得多！",
      "找不到 target 时的两个越界判断缺一不可：if start == len(nums) or nums[start] != target: return [-1, -1]。"
    ],
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    starter: `def search_range(nums: list[int], target: int) -> list[int]:
    # 提示：写一个 lower_bound(x) 找第一个 >= x 的下标，起点是 lower_bound(target)，终点是 lower_bound(target+1) - 1
    pass
`,
    code: `def search_range(nums: list[int], target: int) -> list[int]:
    def lower_bound(x: int) -> int:
        left, right = 0, len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] >= x:
                right = mid - 1
            else:
                left = mid + 1
        return left

    start = lower_bound(target)
    if start == len(nums) or nums[start] != target:
        return [-1, -1]
    end = lower_bound(target + 1) - 1
    return [start, end]`,
    testCode: `
def run_tests(ns):
    if "search_range" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 search_range(nums, target)", "actual": "未找到函数", "error": "请不要修改函数名 search_range"}]
    fn = ns["search_range"]
    cases = [
        ([5, 7, 7, 8, 8, 10], 8, [3, 4]),
        ([5, 7, 7, 8, 8, 10], 6, [-1, -1]),
        ([], 0, [-1, -1]),
        ([1], 1, [0, 0]),
    ]
    results = []
    for idx, (raw, t, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy(), t)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}, target = {t}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}, target = {t}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p51-find-min-rotated",
    num: "51",
    title: "寻找旋转排序数组中的最小值（LeetCode 153）",
    topic: "二分查找",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "已知一个长度为 n 的数组（元素互不相同），预先按照升序排列，经由 1 到 n 次旋转后得到 nums。请你找出并返回数组中的最小元素（要求 O(log n)）。",
    example: "输入：nums = [3, 4, 5, 1, 2]     ->  输出：1\n输入：nums = [4, 5, 6, 7, 0, 1, 2] ->  输出：0\n输入：nums = [11, 13, 15, 17]   ->  输出：11",
    hint: "把 nums[mid] 和最右边 nums[right] 比较！如果 nums[mid] < nums[right]，说明 [mid, right] 是升序的，最小值只可能在 mid 或它左边（right = mid）；否则 nums[mid] > nums[right]，最小值一定在 mid 右边（left = mid + 1）。当 left == right 时停下返回 nums[left]。",
    pitfalls: [
      "为什么和 nums[right] 比而不是和 nums[left] 比？因为如果数组根本没旋转（比如 [1, 2, 3, 4]），nums[mid] > nums[left] 会误判；而和 nums[right] 比在未旋转和旋转两种情况下都永远成立！",
      "循环条件是 while left < right:（不带等号），收缩右边写 right = mid（不要写 mid - 1，因为 mid 本身可能就是最小值）。"
    ],
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    starter: `def find_min(nums: list[int]) -> int:
    # 提示：while left < right，拿 nums[mid] 和 nums[right] 比较
    pass
`,
    code: `def find_min(nums: list[int]) -> int:
    left, right = 0, len(nums) - 1
    while left < right:
        mid = (left + right) // 2
        if nums[mid] < nums[right]:
            right = mid
        else:
            left = mid + 1
    return nums[left]`,
    testCode: `
def run_tests(ns):
    if "find_min" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 find_min(nums)", "actual": "未找到函数", "error": "请不要修改函数名 find_min"}]
    fn = ns["find_min"]
    cases = [
        ([3, 4, 5, 1, 2], 1),
        ([4, 5, 6, 7, 0, 1, 2], 0),
        ([11, 13, 15, 17], 11),
        ([2, 1], 1),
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
    id: "p52-median-two-sorted-arrays",
    num: "52",
    title: "寻找两个正序数组的中位数（LeetCode 4）",
    topic: "二分查找",
    difficulty: "困难",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定两个大小分别为 m 和 n 的正序（从小到大）数组 nums1 和 nums2。请你找出并返回这两个正序数组的中位数。算法的时间复杂度应该为 O(log (m+n))。",
    example: "输入：nums1 = [1, 3], nums2 = [2]     ->  输出：2.0\n输入：nums1 = [1, 2], nums2 = [3, 4]  ->  输出：2.5",
    hint: "对「较短数组」做二分划分！要找合并后左半边一共 (m + n + 1) // 2 个元素，只要在较短的 nums1 中二分选切分点 i，nums2 的切分点 j = half - i 自动确定。满足 nums1 左最大 <= nums2 右最小 且 nums2 左最大 <= nums1 右最小 时即找到完美切分！",
    pitfalls: [
      "必须先保证 nums1 是较短的那个数组（if len(nums1) > len(nums2): nums1, nums2 = nums2, nums1），否则算出来的 j 可能是负数导致越界！",
      "用 float('-inf') 和 float('inf') 处理切分点恰好在 0 或末尾的边界情况，代码会干净十倍。"
    ],
    timeComplexity: "O(log(min(m, n)))",
    spaceComplexity: "O(1)",
    starter: `def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:
    # 提示：保证 nums1 更短，在 nums1 上二分切分点 i，令 j = (m + n + 1) // 2 - i
    pass
`,
    code: `def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:
    if len(nums1) > len(nums2):
        nums1, nums2 = nums2, nums1
    m, n = len(nums1), len(nums2)
    half = (m + n + 1) // 2
    left, right = 0, m

    while left <= right:
        i = (left + right) // 2
        j = half - i
        l1 = nums1[i - 1] if i > 0 else float("-inf")
        r1 = nums1[i] if i < m else float("inf")
        l2 = nums2[j - 1] if j > 0 else float("-inf")
        r2 = nums2[j] if j < n else float("inf")

        if l1 <= r2 and l2 <= r1:
            if (m + n) % 2 == 1:
                return float(max(l1, l2))
            return (max(l1, l2) + min(r1, r2)) / 2.0
        elif l1 > r2:
            right = i - 1
        else:
            left = i + 1
    return 0.0`,
    testCode: `
def run_tests(ns):
    if "find_median_sorted_arrays" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 find_median_sorted_arrays(nums1, nums2)", "actual": "未找到函数", "error": "请不要修改函数名 find_median_sorted_arrays"}]
    fn = ns["find_median_sorted_arrays"]
    cases = [
        ([1, 3], [2], 2.0),
        ([1, 2], [3, 4], 2.5),
        ([], [1], 1.0),
        ([2], [], 2.0),
    ]
    results = []
    for idx, (a, b, exp) in enumerate(cases, 1):
        try:
            got = fn(a.copy(), b.copy())
            ok = abs(got - exp) < 1e-6
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums1 = {a}, nums2 = {b}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums1 = {a}, nums2 = {b}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p53-min-stack",
    num: "53",
    title: "最小栈（LeetCode 155）",
    topic: "栈",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "设计一个支持 push、pop、top 操作，并能在常数时间 O(1) 内检索到最小元素的栈 MinStack。",
    example: 'ms = MinStack(); ms.push(-2); ms.push(0); ms.push(-3)\nms.getMin() -> -3; ms.pop(); ms.top() -> 0; ms.getMin() -> -2',
    hint: "双栈同步法：准备一个普通栈 stack 和一个辅助最小值栈 min_stack。每次 push(val) 时，stack 正常压入 val，min_stack 压入 min(val, min_stack[-1])（若为空则压 val）；pop 时两个栈一起 pop；getMin 直接返回 min_stack[-1]。",
    pitfalls: [
      "为什么 min_stack 必须和 stack 同步等长（即使新数比当前最小值大也要压一次当前最小值）？这样 pop 时直接两个一起 pop 就能保证永远对应，绝不会出错！",
      "注意题目要求的方法名：push、pop、top、getMin。"
    ],
    timeComplexity: "所有操作 O(1)",
    spaceComplexity: "O(n)",
    starter: `class MinStack:
    def __init__(self):
        pass

    def push(self, val: int) -> None:
        pass

    def pop(self) -> None:
        pass

    def top(self) -> int:
        pass

    def getMin(self) -> int:
        pass
`,
    code: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val: int) -> None:
        self.stack.append(val)
        cur_min = val if not self.min_stack else min(val, self.min_stack[-1])
        self.min_stack.append(cur_min)

    def pop(self) -> None:
        self.stack.pop()
        self.min_stack.pop()

    def top(self) -> int:
        return self.stack[-1]

    def getMin(self) -> int:
        return self.min_stack[-1]`,
    testCode: `
def run_tests(ns):
    if "MinStack" not in ns:
        return [{"name": "类检查", "passed": False, "input": "-", "expected": "定义 class MinStack", "actual": "未找到 MinStack 类", "error": "请不要修改类名 MinStack"}]
    Cls = ns["MinStack"]
    try:
        ms = Cls()
        ms.push(-2)
        ms.push(0)
        ms.push(-3)
        c1 = ms.getMin()
        ms.pop()
        c2 = ms.top()
        c3 = ms.getMin()
        checks = [
            ("push(-2,0,-3) 后 getMin()", c1, -3),
            ("pop() 后 top()", c2, 0),
            ("pop() 后 getMin()", c3, -2),
        ]
        return [
            {"name": name, "passed": got == exp, "input": name, "expected": repr(exp), "actual": repr(got), "error": None}
            for name, got, exp in checks
        ]
    except Exception as e:
        return [{"name": "运行检查", "passed": False, "input": "MinStack 操作序列", "expected": "正常执行", "actual": "运行报错", "error": f"{type(e).__name__}: {e}"}]
`
  },
  {
    id: "p54-decode-string",
    num: "54",
    title: "字符串解码（LeetCode 394）",
    topic: "栈",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个经过编码的字符串，返回它解码后的字符串。编码规则为: k[encoded_string]，表示其中方括号内部的 encoded_string 正好重复 k 次（支持嵌套，如 3[a2[c]]）。",
    example: '输入：s = "3[a]2[bc]"     ->  输出："aaabcbc"\n输入：s = "3[a2[c]]"      ->  输出："accaccacc"\n输入：s = "2[abc]3[cd]ef" ->  输出："abcabccdcdcdef"',
    hint: "用栈处理嵌套括号！维护当前字符串 cur_str = \"\" 和当前数字 cur_num = 0。① 遇到数字：cur_num = cur_num * 10 + int(ch)；② 遇到 '['：把 (cur_str, cur_num) 一起压栈并重置；③ 遇到 ']'：弹出 (prev_str, k)，更新 cur_str = prev_str + cur_str * k；④ 遇到字母：cur_str += ch。",
    pitfalls: [
      "数字可能是多位数（比如 \"10[a]\"），不能直接 int(ch)，必须用 cur_num = cur_num * 10 + int(ch) 累加！",
      "遇到 '[' 时把外层的 (cur_str, cur_num) 入栈后，别忘了立刻重置 cur_str = \"\" 和 cur_num = 0，给括号里面腾出干净环境。"
    ],
    timeComplexity: "O(输出长度)",
    spaceComplexity: "O(输出长度)",
    starter: `def decode_string(s: str) -> str:
    # 提示：遇到 '[' 把 (cur_str, cur_num) 压栈重置，遇到 ']' 弹栈拼接 prev_str + cur_str * k
    pass
`,
    code: `def decode_string(s: str) -> str:
    stack = []
    cur_str = ""
    cur_num = 0
    for ch in s:
        if ch.isdigit():
            cur_num = cur_num * 10 + int(ch)
        elif ch == "[":
            stack.append((cur_str, cur_num))
            cur_str = ""
            cur_num = 0
        elif ch == "]":
            prev_str, k = stack.pop()
            cur_str = prev_str + cur_str * k
        else:
            cur_str += ch
    return cur_str`,
    testCode: `
def run_tests(ns):
    if "decode_string" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 decode_string(s)", "actual": "未找到函数", "error": "请不要修改函数名 decode_string"}]
    fn = ns["decode_string"]
    cases = [
        ("3[a]2[bc]", "aaabcbc"),
        ("3[a2[c]]", "accaccacc"),
        ("2[abc]3[cd]ef", "abcabccdcdcdef"),
        ("10[a]", "aaaaaaaaaa"),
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
    id: "p55-daily-temperatures",
    num: "55",
    title: "每日温度（LeetCode 739）",
    topic: "栈",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个整数数组 temperatures 表示每天的温度，返回一个数组 answer，其中 answer[i] 是指对于第 i 天，下一个更高温度出现在几天后；如果之后都不会升高，则用 0 代替。",
    example: "输入：temperatures = [73,74,75,71,69,72,76,73]  ->  输出：[1,1,4,2,1,1,0,0]",
    hint: "单调递减栈（存还没找到更高温度的「下标」）：遍历第 i 天温度 t，只要栈不空且 t > temperatures[stack[-1]]，说明栈顶那天等到了更高温度！弹出 prev_day = stack.pop()，直接记下 ans[prev_day] = i - prev_day，然后把 i 压栈。",
    pitfalls: [
      "栈里存的是「下标」（第几天），这样才能算出天数差 i - prev_day。",
      "ans 提前初始化成全 0（[0] * len(temperatures)），这样栈里最后剩下来的天自动就是 0。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starter: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    # 提示：单调栈存下标，遇到比栈顶更高的温度就弹出并计算天数差
    pass
`,
    code: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    ans = [0] * len(temperatures)
    stack = []
    for i, t in enumerate(temperatures):
        while stack and t > temperatures[stack[-1]]:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans`,
    testCode: `
def run_tests(ns):
    if "daily_temperatures" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 daily_temperatures(temperatures)", "actual": "未找到函数", "error": "请不要修改函数名 daily_temperatures"}]
    fn = ns["daily_temperatures"]
    cases = [
        ([73, 74, 75, 71, 69, 72, 76, 73], [1, 1, 4, 2, 1, 1, 0, 0]),
        ([30, 40, 50, 60], [1, 1, 1, 0]),
        ([30, 60, 90], [1, 1, 0]),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"temperatures = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"temperatures = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p56-largest-rectangle-histogram",
    num: "56",
    title: "柱状图中最大的矩形（LeetCode 84）",
    topic: "栈",
    difficulty: "困难",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定 n 个非负整数，用来表示柱状图中各个柱子的高度。每个柱子彼此相邻且宽度为 1。求在该柱状图中，能够勾勒出来的矩形的最大面积。",
    example: "输入：heights = [2, 1, 5, 6, 2, 3]  ->  输出：10（5 和 6 组成的 2×5 矩形）\n输入：heights = [2, 4]              ->  输出：4",
    hint: "单调递增栈 + 前后哨兵 0！把 heights 前后各补一个 0（[0] + heights + [0]），维护严格单调递增栈（存下标）。当新柱子比栈顶矮时，栈顶柱子 h 就遇到了右边第一个比它矮的柱子 i，而它左边第一个比它矮的柱子正是新的栈顶 stack[-1]，宽度就是 i - stack[-1] - 1！",
    pitfalls: [
      "为什么前后加 0？前面加 0 保证栈永远不会空（不用特判 stack 空）；后面加 0 保证最后所有柱子都能被弹出来结算面积！",
      "宽度公式：右边第一矮位置是 i，左边第一矮位置是新的 stack[-1]（都不包含在内），所以中间宽度是 i - stack[-1] - 1。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starter: `def largest_rectangle_area(heights: list[int]) -> int:
    # 提示：heights = [0] + heights + [0]，用单调递增栈存下标，遇到更矮柱子时弹出结算面积
    pass
`,
    code: `def largest_rectangle_area(heights: list[int]) -> int:
    heights = [0] + heights + [0]
    stack = [0]
    ans = 0
    for i in range(1, len(heights)):
        while heights[i] < heights[stack[-1]]:
            h = heights[stack.pop()]
            w = i - stack[-1] - 1
            ans = max(ans, h * w)
        stack.append(i)
    return ans`,
    testCode: `
def run_tests(ns):
    if "largest_rectangle_area" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 largest_rectangle_area(heights)", "actual": "未找到函数", "error": "请不要修改函数名 largest_rectangle_area"}]
    fn = ns["largest_rectangle_area"]
    cases = [
        ([2, 1, 5, 6, 2, 3], 10),
        ([2, 4], 4),
        ([1], 1),
        ([0, 9], 9),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"heights = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"heights = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p57-kth-largest-element",
    num: "57",
    title: "数组中的第 K 个最大元素（LeetCode 215）",
    topic: "堆",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定整数数组 nums 和整数 k，请返回数组中第 k 个最大的元素（请注意是排序后的第 k 个最大元素，而不是第 k 个不同元素；字节/腾讯超高频题）。",
    example: "输入：nums = [3, 2, 1, 5, 6, 4], k = 2          ->  输出：5\n输入：nums = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4 ->  输出：4",
    hint: "Python 用 heapq 维护一个「大小为 k 的小顶堆」超稳：遍历每个数字，先 heapq.heappush(heap, num)；只要堆的大小超过 k（len(heap) > k），就把堆顶最小的数 heapq.heappop(heap) 踢出去。最后堆里留下的正好是最大的 k 个数，堆顶 heap[0] 就是第 k 大！（面试也可手写三路快排 QuickSelect）",
    pitfalls: [
      "记住口诀：求「第 K 大」用「大小为 K 的小顶堆」（把小的都踢出去，剩下的堆顶就是第 K 大），正好 Python 的 heapq 默认就是小顶堆！",
      "别忘了导入 import heapq；面试被禁止调 sorted() 时用 heapq 或快排选择。"
    ],
    timeComplexity: "O(n log k)（QuickSelect 平均 O(n)）",
    spaceComplexity: "O(k)",
    starter: `import heapq

def find_kth_largest(nums: list[int], k: int) -> int:
    # 提示：维护一个大小为 k 的小顶堆（heapq.heappush / heappop），最后返回 heap[0]
    pass
`,
    code: `import heapq

def find_kth_largest(nums: list[int], k: int) -> int:
    heap = []
    for num in nums:
        heapq.heappush(heap, num)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,
    testCode: `
def run_tests(ns):
    if "find_kth_largest" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 find_kth_largest(nums, k)", "actual": "未找到函数", "error": "请不要修改函数名 find_kth_largest"}]
    fn = ns["find_kth_largest"]
    cases = [
        ([3, 2, 1, 5, 6, 4], 2, 5),
        ([3, 2, 3, 1, 2, 4, 5, 5, 6], 4, 4),
        ([1], 1, 1),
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
    id: "p58-top-k-frequent",
    num: "58",
    title: "前 K 个高频元素（LeetCode 347）",
    topic: "堆",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个整数数组 nums 和一个整数 k，请你返回其中出现频率前 k 高的元素（可以按任意顺序返回）。",
    example: "输入：nums = [1, 1, 1, 2, 2, 3], k = 2  ->  输出：[1, 2]\n输入：nums = [1], k = 1                 ->  输出：[1]",
    hint: "Counter 统计频次 + 大小为 k 的小顶堆！先 counts = Counter(nums)，然后把 (freq, num) 放进小顶堆（Python 按元组第一项 freq 比大小），超过 k 个就 heappop 踢掉频次最小的，最后返回堆里所有 num。",
    pitfalls: [
      "元组一定要写 (freq, num)（频次放前面！），这样 heapq 才会按出现频率排大小。",
      "工程里 Python 也有内置写法 [item for item, _ in Counter(nums).most_common(k)]，但面试考察的是堆（O(n log k)）或桶排序（O(n)）。"
    ],
    timeComplexity: "O(n log k)",
    spaceComplexity: "O(n)",
    starter: `from collections import Counter
import heapq

def top_k_frequent(nums: list[int], k: int) -> list[int]:
    # 提示：Counter 统计频次，再用大小为 k 的小顶堆存 (freq, num)
    pass
`,
    code: `from collections import Counter
import heapq

def top_k_frequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    heap = []
    for num, freq in counts.items():
        heapq.heappush(heap, (freq, num))
        if len(heap) > k:
            heapq.heappop(heap)
    return [num for _, num in heap]`,
    testCode: `
def run_tests(ns):
    if "top_k_frequent" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 top_k_frequent(nums, k)", "actual": "未找到函数", "error": "请不要修改函数名 top_k_frequent"}]
    fn = ns["top_k_frequent"]
    cases = [
        ([1, 1, 1, 2, 2, 3], 2, [1, 2]),
        ([1], 1, [1]),
        ([4, 1, -1, 2, -1, 2, 3], 2, [-1, 2]),
    ]
    results = []
    for idx, (raw, k, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy(), k)
            ok = isinstance(got, list) and sorted(got) == sorted(exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}, k = {k}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}, k = {k}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p59-median-finder",
    num: "59",
    title: "数据流的中位数（LeetCode 295）",
    topic: "堆",
    difficulty: "困难",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "设计一个支持以下两种操作的数据结构 MedianFinder：addNum(num) 从数据流中添加一个整数到数据结构中；findMedian() 返回目前所有元素的中位数。",
    example: "mf = MedianFinder(); mf.addNum(1); mf.addNum(2)\nmf.findMedian() -> 1.5; mf.addNum(3); mf.findMedian() -> 2.0",
    hint: "「对顶堆（一个大顶堆 + 一个小顶堆）」！small（存较小的一半，用负数存进 heapq 模拟大顶堆）和 large（存较大的一半，正常小顶堆）。始终保持 len(small) == len(large) 或 len(small) == len(large) + 1：新数先过一遍 small 再把最大值推给 large；如果 large 比 small 多，再弹回一个给 small。",
    pitfalls: [
      "Python 的 heapq 只有小顶堆！要模拟大顶堆存较小数时，压入 -num、取出时再加负号变回正数。",
      "直接每次 addNum 后先推入 small 再弹出最大值给 large，最后平衡长度，这样绝不会出现 small 的最大值比 large 的最小值还大的情况（不用自己写一堆大小分类讨论！）。"
    ],
    timeComplexity: "addNum O(log n)，findMedian O(1)",
    spaceComplexity: "O(n)",
    starter: `import heapq

class MedianFinder:
    def __init__(self):
        pass

    def addNum(self, num: int) -> None:
        pass

    def findMedian(self) -> float:
        pass
`,
    code: `import heapq

class MedianFinder:
    def __init__(self):
        self.small = []  # 大顶堆（存负数）：存放较小的一半
        self.large = []  # 小顶堆：存放较大的一半

    def addNum(self, num: int) -> None:
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self) -> float:
        if len(self.small) > len(self.large):
            return float(-self.small[0])
        return (-self.small[0] + self.large[0]) / 2.0`,
    testCode: `
def run_tests(ns):
    if "MedianFinder" not in ns:
        return [{"name": "类检查", "passed": False, "input": "-", "expected": "定义 class MedianFinder", "actual": "未找到 MedianFinder 类", "error": "请不要修改类名 MedianFinder"}]
    Cls = ns["MedianFinder"]
    try:
        mf = Cls()
        mf.addNum(1)
        mf.addNum(2)
        m1 = mf.findMedian()
        mf.addNum(3)
        m2 = mf.findMedian()
        mf.addNum(0)
        m3 = mf.findMedian()
        checks = [
            ("加入 [1, 2] 后中位数", m1, 1.5),
            ("加入 [1, 2, 3] 后中位数", m2, 2.0),
            ("加入 [1, 2, 3, 0] 后中位数", m3, 1.5),
        ]
        return [
            {"name": name, "passed": abs(got - exp) < 1e-6, "input": name, "expected": repr(exp), "actual": repr(got), "error": None}
            for name, got, exp in checks
        ]
    except Exception as e:
        return [{"name": "运行检查", "passed": False, "input": "MedianFinder 操作序列", "expected": "正常执行", "actual": "运行报错", "error": f"{type(e).__name__}: {e}"}]
`
  },
  {
    id: "p60-jump-game",
    num: "60",
    title: "跳跃游戏（LeetCode 55）",
    topic: "贪心",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个非负整数数组 nums，你最初位于数组的第一个下标。数组中的每个元素代表你在该位置可以跳跃的最大长度。判断你是否能够到达最后一个下标。",
    example: "输入：nums = [2, 3, 1, 1, 4]  ->  输出：True\n输入：nums = [3, 2, 1, 0, 4]  ->  输出：False（永远卡在下标 3 的 0 上）",
    hint: "贪心维护「目前能到达的最远下标 max_reach」：从左到右遍历 i 和 step，如果 i > max_reach 说明根本走不到第 i 格，直接返回 False；否则更新 max_reach = max(max_reach, i + step)，一旦 max_reach >= len(nums) - 1 就返回 True。",
    pitfalls: [
      "必须先检查 if i > max_reach: return False！千万不能不管能不能走到当前格子就盲目用 i + nums[i] 去更新 max_reach。",
      "只有一个元素（如 [0]）时，已经在最后一个下标上了，应该返回 True。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def can_jump(nums: list[int]) -> bool:
    # 提示：维护能到达的最远位置 max_reach，若当前下标 i > max_reach 说明到不了
    pass
`,
    code: `def can_jump(nums: list[int]) -> bool:
    max_reach = 0
    for i, step in enumerate(nums):
        if i > max_reach:
            return False
        max_reach = max(max_reach, i + step)
        if max_reach >= len(nums) - 1:
            return True
    return True`,
    testCode: `
def run_tests(ns):
    if "can_jump" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 can_jump(nums)", "actual": "未找到函数", "error": "请不要修改函数名 can_jump"}]
    fn = ns["can_jump"]
    cases = [
        ([2, 3, 1, 1, 4], True),
        ([3, 2, 1, 0, 4], False),
        ([0], True),
        ([2, 0, 0], True),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            ok = (got is exp) or (got == exp and isinstance(got, bool))
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p61-jump-game-ii",
    num: "61",
    title: "跳跃游戏 II（LeetCode 45）",
    topic: "贪心",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个长度为 n 的非负整数数组 nums，假设你总是可以到达数组的最后一个位置。返回到达 nums[n - 1] 的最小跳跃次数。",
    example: "输入：nums = [2, 3, 1, 1, 4]  ->  输出：2（0 -> 1 -> 4）\n输入：nums = [2, 3, 0, 1, 4]  ->  输出：2",
    hint: "「按步数画边界」的贪心：end 记录当前这一跳能到的最远边界，farthest 记录下一跳最远能摸到哪。遍历 i 从 0 到 len(nums) - 2（不到最后一个！）：不断更新 farthest = max(farthest, i + nums[i])；每当走到当前边界 i == end，就必须再跳一步 steps += 1，并把新边界更新为 end = farthest。",
    pitfalls: [
      "循环只跑到 len(nums) - 2（range(len(nums) - 1)）！因为到达最后一格就已经结束了，如果遍历到 len(nums) - 1 且刚好 i == end，会多算一跳！",
      "长度为 1（如 [0]）时不需要跳，循环 0 次直接返回 0。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def jump(nums: list[int]) -> int:
    # 提示：遍历 range(len(nums) - 1)，走到当前跳的边界 i == end 时 steps += 1 并更新 end = farthest
    pass
`,
    code: `def jump(nums: list[int]) -> int:
    steps = 0
    end = 0
    farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == end:
            steps += 1
            end = farthest
    return steps`,
    testCode: `
def run_tests(ns):
    if "jump" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 jump(nums)", "actual": "未找到函数", "error": "请不要修改函数名 jump"}]
    fn = ns["jump"]
    cases = [
        ([2, 3, 1, 1, 4], 2),
        ([2, 3, 0, 1, 4], 2),
        ([0], 0),
        ([1, 2, 1, 1, 1], 3),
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
    id: "p62-partition-labels",
    num: "62",
    title: "划分字母区间（LeetCode 763）",
    topic: "贪心",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个字符串 s。我们要把这个字符串划分为尽可能多的片段，同一字母最多出现在一个片段中。返回一个表示每个字符串片段的长度的列表。",
    example: '输入：s = "ababcbacadefegdehijhklij"  ->  输出：[9, 7, 8]\n输入：s = "eccbbbbdec"                ->  输出：[10]',
    hint: "「记录最后出现位置 + 贪心扩右边界」：先遍历一遍用字典 last[ch] = i 记下每个字母最后一次出现的下标。再从头走一遍，维护当前片段起点 start 和必须包含的最远终点 end = max(end, last[ch])；当下标 i 刚好追上 end（i == end）时，说明这一段里所有字母后面都不会再出现了，立刻切一刀！",
    pitfalls: [
      "切下一段后，记得把 start 更新为 i + 1；当前段长度是 end - start + 1。",
      "和「跳跃游戏 II」几乎同构：都在维护最远右边界，并在 i == end 时结算一次！"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)（最多 26 个字母）",
    starter: `def partition_labels(s: str) -> list[int]:
    # 提示：先记录每个字母最后出现的下标 last = {ch: i ...}，再贪心扩张 end，当 i == end 时切分
    pass
`,
    code: `def partition_labels(s: str) -> list[int]:
    last = {ch: i for i, ch in enumerate(s)}
    res = []
    start = end = 0
    for i, ch in enumerate(s):
        end = max(end, last[ch])
        if i == end:
            res.append(end - start + 1)
            start = i + 1
    return res`,
    testCode: `
def run_tests(ns):
    if "partition_labels" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 partition_labels(s)", "actual": "未找到函数", "error": "请不要修改函数名 partition_labels"}]
    fn = ns["partition_labels"]
    cases = [
        ("ababcbacadefegdehijhklij", [9, 7, 8]),
        ("eccbbbbdec", [10]),
        ("abc", [1, 1, 1]),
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
    id: "p63-pascals-triangle",
    num: "63",
    title: "杨辉三角（LeetCode 118）",
    topic: "动态规划",
    difficulty: "简单",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个非负整数 numRows，生成「杨辉三角」的前 numRows 行。在杨辉三角中，每个数是它左上方和右上方的数的和。",
    example: "输入：numRows = 5  ->  输出：[[1], [1,1], [1,2,1], [1,3,3,1], [1,4,6,4,1]]",
    hint: "逐行构造二维数组：第 i 行有 i + 1 个数，先全部填成 1（row = [1] * (i + 1)），然后中间下标 j 从 1 到 i - 1，更新 row[j] = res[i - 1][j - 1] + res[i - 1][j]。",
    pitfalls: [
      "每行首尾两项天然是 1，直接用 [1] * (i + 1) 初始化就能省掉边界判断！",
      "内层循环从 1 到 i - 1（range(1, i)），前两行（i = 0, 1）不会进内层循环。"
    ],
    timeComplexity: "O(numRows²)",
    spaceComplexity: "O(1)（不计返回数组）",
    starter: `def generate(num_rows: int) -> list[list[int]]:
    # 提示：每行初始化为 [1] * (i + 1)，中间元素等于上一行 j-1 与 j 之和
    pass
`,
    code: `def generate(num_rows: int) -> list[list[int]]:
    res = []
    for i in range(num_rows):
        row = [1] * (i + 1)
        for j in range(1, i):
            row[j] = res[i - 1][j - 1] + res[i - 1][j]
        res.append(row)
    return res`,
    testCode: `
def run_tests(ns):
    if "generate" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 generate(num_rows)", "actual": "未找到函数", "error": "请不要修改函数名 generate"}]
    fn = ns["generate"]
    cases = [
        (5, [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]),
        (1, [[1]]),
    ]
    results = []
    for idx, (n, exp) in enumerate(cases, 1):
        try:
            got = fn(n)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"num_rows = {n}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"num_rows = {n}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p64-house-robber",
    num: "64",
    title: "打家劫舍（LeetCode 198）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "你是一个专业的小偷，计划偷窃沿街的房屋。每间房内都藏有一定的现金，影响你偷窃的唯一制约因素就是相邻的房屋装有相互连通的防盗系统（不能偷相邻两间）。给定一个代表每个房屋存放金额的非负整数数组 nums，计算不触动警报装置的情况下，一夜之内能够偷窃到的最高金额。",
    example: "输入：nums = [1, 2, 3, 1]     ->  输出：4（偷 1 号和 3 号：1 + 3 = 4）\n输入：nums = [2, 7, 9, 3, 1]  ->  输出：12（2 + 9 + 1 = 12）",
    hint: "一维 DP（或两个滚动变量）：到第 i 间房时只有两个选择——① 不偷它，最多还是前 i - 1 间的最大钱数 curr；② 偷它，那就不能偷前一间，钱数是 prev + num。所以每步只需 prev, curr = curr, max(curr, prev + num)！",
    pitfalls: [
      "千万别直接用「奇数下标和 vs 偶数下标和」取最大值！反例：[2, 1, 1, 2]，最优解是 2 + 2 = 4（中间空了两格）。",
      "用 prev, curr = 0, 0 两个变量滚动更新，连空数组和 1 个元素的边界都能天然兼容！"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def rob(nums: list[int]) -> int:
    # 提示：prev, curr = 0, 0，每步选 max(不偷 curr, 偷 prev + num)
    pass
`,
    code: `def rob(nums: list[int]) -> int:
    prev = curr = 0
    for num in nums:
        prev, curr = curr, max(curr, prev + num)
    return curr`,
    testCode: `
def run_tests(ns):
    if "rob" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 rob(nums)", "actual": "未找到函数", "error": "请不要修改函数名 rob"}]
    fn = ns["rob"]
    cases = [
        ([1, 2, 3, 1], 4),
        ([2, 7, 9, 3, 1], 12),
        ([2, 1, 1, 2], 4),
        ([5], 5),
        ([], 0),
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
    id: "p65-perfect-squares",
    num: "65",
    title: "完全平方数（LeetCode 279）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个整数 n，返回和为 n 的完全平方数的最少数量（例如 1, 4, 9, 16... 都是完全平方数）。",
    example: "输入：n = 12  ->  输出：3（12 = 4 + 4 + 4）\n输入：n = 13  ->  输出：2（13 = 4 + 9）",
    hint: "和「LC 322 零钱兑换」一模一样！把 1, 4, 9, 16... 看成无限供应的硬币，要凑出总金额 n！dp = [n + 1] * (n + 1), dp[0] = 0，遍历平方数 sq = j * j <= n，内层 for i in range(sq, n + 1): dp[i] = min(dp[i], dp[i - sq] + 1)。",
    pitfalls: [
      "这就是换了个马甲的「零钱兑换」，硬币面额换成了 j * j（j * j <= n）而已，直接套同一套模板！",
      "贪心每次减最大平方数会错：例如 n = 12，贪心是 9 + 1 + 1 + 1（4 个），最优解是 4 + 4 + 4（3 个）。"
    ],
    timeComplexity: "O(n * √n)",
    spaceComplexity: "O(n)",
    starter: `def num_squares(n: int) -> int:
    # 提示：把 1, 4, 9... 看成硬币，完全等价于「零钱兑换」模板！
    pass
`,
    code: `def num_squares(n: int) -> int:
    dp = [n + 1] * (n + 1)
    dp[0] = 0
    j = 1
    while j * j <= n:
        sq = j * j
        for i in range(sq, n + 1):
            dp[i] = min(dp[i], dp[i - sq] + 1)
        j += 1
    return dp[n]`,
    testCode: `
def run_tests(ns):
    if "num_squares" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 num_squares(n)", "actual": "未找到函数", "error": "请不要修改函数名 num_squares"}]
    fn = ns["num_squares"]
    cases = [
        (12, 3),
        (13, 2),
        (1, 1),
        (4, 1),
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
    id: "p66-word-break",
    num: "66",
    title: "单词拆分（LeetCode 139）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个字符串 s 和一个字符串列表 wordDict 作为字典。如果可以利用字典中出现的一个或多个单词拼接出 s，则返回 True（字典中的单词可以重复使用）。",
    example: '输入：s = "leetcode", wordDict = ["leet", "code"]  ->  输出：True\n输入：s = "catsandog", wordDict = ["cats", "dog", "sand", "and", "cat"]  ->  输出：False',
    hint: "一维布尔 DP：先把 wordDict 转成 word_set = set(wordDict) 方便 O(1) 查询。定义 dp[i] 表示「s 的前 i 个字符 s[:i] 能否被拼出」，dp[0] = True。遍历 i 从 1 到 n，枚举切分点 j 从 0 到 i - 1：只要 dp[j] 为 True 且 s[j:i] in word_set，则 dp[i] = True 并直接 break。",
    pitfalls: [
      "dp 长度是 len(s) + 1，dp[0] = True 代表空串合法，最后返回 dp[len(s)]。",
      "找到一个合法的切分点 j 使 dp[i] = True 后，立刻 break 跳出内层 j 循环，能大幅提速。"
    ],
    timeComplexity: "O(n²)",
    spaceComplexity: "O(n + 字典大小)",
    starter: `def word_break(s: str, word_dict: list[str]) -> bool:
    # 提示：dp[i] 表示前 i 个字符能否拆出，若存在 j 使 dp[j] and s[j:i] in word_set 则 dp[i] = True
    pass
`,
    code: `def word_break(s: str, word_dict: list[str]) -> bool:
    word_set = set(word_dict)
    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and s[j:i] in word_set:
                dp[i] = True
                break
    return dp[n]`,
    testCode: `
def run_tests(ns):
    if "word_break" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 word_break(s, word_dict)", "actual": "未找到函数", "error": "请不要修改函数名 word_break"}]
    fn = ns["word_break"]
    cases = [
        ("leetcode", ["leet", "code"], True),
        ("applepenapple", ["apple", "pen"], True),
        ("catsandog", ["cats", "dog", "sand", "and", "cat"], False),
    ]
    results = []
    for idx, (s, wd, exp) in enumerate(cases, 1):
        try:
            got = fn(s, wd.copy())
            ok = (got is exp) or (got == exp and isinstance(got, bool))
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"s = {s!r}, word_dict = {wd}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"s = {s!r}, word_dict = {wd}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p67-longest-increasing-subsequence",
    num: "67",
    title: "最长递增子序列（LeetCode 300）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个整数数组 nums，找到其中最长「严格递增子序列」的长度（子序列不要求连续，只需保持相对顺序；面试必考基础动规）。",
    example: "输入：nums = [10, 9, 2, 5, 3, 7, 101, 18]  ->  输出：4（[2, 3, 7, 101]）\n输入：nums = [7, 7, 7, 7]                 ->  输出：1",
    hint: "基础 O(n²) DP：定义 dp[i] 表示「以 nums[i] 结尾的最长递增子序列长度」，全初始化为 1。对每个 i，回头看前面所有 j < i：只要 nums[j] < nums[i]，就可以接在它后面，dp[i] = max(dp[i], dp[j] + 1)。最后返回 max(dp)。",
    pitfalls: [
      "题目要求「严格递增」，所以判断条件必须是 nums[j] < nums[i]（不能写 <=，否则 [7, 7, 7] 会算错）。",
      "最后的答案不一定是 dp[-1]，而是所有位置里的最大值 max(dp)！"
    ],
    timeComplexity: "O(n²)（贪心+二分可优化到 O(n log n)）",
    spaceComplexity: "O(n)",
    starter: `def length_of_lis(nums: list[int]) -> int:
    # 提示：dp[i] 表示以 nums[i] 结尾的最长递增子序列长度，初始化全为 1，最后返回 max(dp)
    pass
`,
    code: `def length_of_lis(nums: list[int]) -> int:
    if not nums:
        return 0
    n = len(nums)
    dp = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
    testCode: `
def run_tests(ns):
    if "length_of_lis" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 length_of_lis(nums)", "actual": "未找到函数", "error": "请不要修改函数名 length_of_lis"}]
    fn = ns["length_of_lis"]
    cases = [
        ([10, 9, 2, 5, 3, 7, 101, 18], 4),
        ([0, 1, 0, 3, 2, 3], 4),
        ([7, 7, 7, 7], 1),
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
    id: "p68-max-product-subarray",
    num: "68",
    title: "乘积最大子数组（LeetCode 152）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个整数数组 nums（可能包含正数、负数和 0），请你找出数组中乘积最大的非空连续子数组，并返回该子数组所对应的乘积。",
    example: "输入：nums = [2, 3, -2, 4]  ->  输出：6（[2, 3]）\n输入：nums = [-2, 0, -1]    ->  输出：0\n输入：nums = [-2, 3, -4]    ->  输出：24（负负得正！）",
    hint: "同时维护「当前最大乘积 cur_max」和「当前最小乘积 cur_min」！因为负数乘以当前最小值（负得很厉害的数）可能会负负得正变成最大！每步算候选三元组 (num, cur_max * num, cur_min * num) 里的 max 和 min 即可。",
    pitfalls: [
      "为什么只记最大乘积不够（会错）？因为像 [-2, 3, -4]，走到 3 时最小乘积是 -6，再遇到 -4 就能翻盘成 (-6) * (-4) = 24！",
      "更新 cur_max 和 cur_min 时一定要用上一轮的旧值同时算（比如用临时变量或元组解包），别先改了 cur_max 又拿新 cur_max 去算 cur_min。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def max_product(nums: list[int]) -> int:
    # 提示：同时维护 cur_max 和 cur_min，防止负负得正翻盘！
    pass
`,
    code: `def max_product(nums: list[int]) -> int:
    cur_max = cur_min = ans = nums[0]
    for num in nums[1:]:
        candidates = (num, cur_max * num, cur_min * num)
        cur_max = max(candidates)
        cur_min = min(candidates)
        ans = max(ans, cur_max)
    return ans`,
    testCode: `
def run_tests(ns):
    if "max_product" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 max_product(nums)", "actual": "未找到函数", "error": "请不要修改函数名 max_product"}]
    fn = ns["max_product"]
    cases = [
        ([2, 3, -2, 4], 6),
        ([-2, 0, -1], 0),
        ([-2, 3, -4], 24),
        ([-2], -2),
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
    id: "p69-partition-equal-subset-sum",
    num: "69",
    title: "分割等和子集（LeetCode 416）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个只包含正整数的非空数组 nums。请你判断是否可以将这个数组分割成两个子集，使得两个子集的元素和相等。",
    example: "输入：nums = [1, 5, 11, 5]  ->  输出：True（[1, 5, 5] 和 [11]）\n输入：nums = [1, 2, 3, 5]   ->  输出：False",
    hint: "0-1 背包！总和 total 如果是奇数直接返回 False；否则问题等价于：能否从 nums 里挑出若干个数（每个最多选 1 次），正好凑出 target = total // 2？定义布尔数组 dp = [False] * (target + 1), dp[0] = True，外层遍历 num，内层从 target 倒序走到 num 更新 dp[i] = dp[i] or dp[i - num]。",
    pitfalls: [
      "和「零钱兑换（完全背包）」最核心的区别：这里每个数只能用 1 次（0-1 背包），所以内层必须「倒序遍历」range(target, num - 1, -1)！正序会把同一个数重复选多次。",
      "记得先判断 if total % 2 != 0: return False。"
    ],
    timeComplexity: "O(n * target)",
    spaceComplexity: "O(target)",
    starter: `def can_partition(nums: list[int]) -> bool:
    # 提示：总和为奇数直接 False；否则 0-1 背包凑 target = sum(nums) // 2（内层倒序！）
    pass
`,
    code: `def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 != 0:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for num in nums:
        for i in range(target, num - 1, -1):
            if dp[i - num]:
                dp[i] = True
    return dp[target]`,
    testCode: `
def run_tests(ns):
    if "can_partition" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 can_partition(nums)", "actual": "未找到函数", "error": "请不要修改函数名 can_partition"}]
    fn = ns["can_partition"]
    cases = [
        ([1, 5, 11, 5], True),
        ([1, 2, 3, 5], False),
        ([1, 2, 5], False),
        ([2, 2, 3, 5], False),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn(raw.copy())
            ok = (got is exp) or (got == exp and isinstance(got, bool))
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"nums = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"nums = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p70-longest-valid-parentheses",
    num: "70",
    title: "最长有效括号（LeetCode 32）",
    topic: "动态规划",
    difficulty: "困难",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个只包含 '(' 和 ')' 的字符串，找出最长有效（格式正确且连续）括号子串的长度。",
    example: '输入：s = "(()"     ->  输出：2（"()"）\n输入：s = ")()())"  ->  输出：4（"()()"）\n输入：s = ""        ->  输出：0',
    hint: "用栈存下标（最简洁不易错的解法！）：栈底先放一个哨兵 -1（stack = [-1]）代表「最后一个没匹配的右括号位置」。遇到 '(' 把下标压栈；遇到 ')' 先 pop() 弹出栈顶：如果栈空了，把当前下标 i 压进去当新哨兵；否则说明匹配成功，当前长度就是 i - stack[-1]！",
    pitfalls: [
      "为什么初始化 stack = [-1]？因为像 \"()\" 在 i = 1 弹出 0 后，栈顶剩下 -1，长度正好是 1 - (-1) = 2！",
      "用栈写这题比一维 DP 分类讨论干净得多，只需 10 行代码。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    starter: `def longest_valid_parentheses(s: str) -> int:
    # 提示：stack = [-1] 当哨兵，遇到 '(' 压下标；遇到 ')' 先 pop，栈空则压入 i 当新哨兵，否则算 i - stack[-1]
    pass
`,
    code: `def longest_valid_parentheses(s: str) -> int:
    stack = [-1]
    ans = 0
    for i, ch in enumerate(s):
        if ch == "(":
            stack.append(i)
        else:
            stack.pop()
            if not stack:
                stack.append(i)
            else:
                ans = max(ans, i - stack[-1])
    return ans`,
    testCode: `
def run_tests(ns):
    if "longest_valid_parentheses" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 longest_valid_parentheses(s)", "actual": "未找到函数", "error": "请不要修改函数名 longest_valid_parentheses"}]
    fn = ns["longest_valid_parentheses"]
    cases = [
        ("(()", 2),
        (")()())", 4),
        ("", 0),
        ("()(()", 2),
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
    id: "p71-unique-paths",
    num: "71",
    title: "不同路径（LeetCode 62）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "一个机器人位于一个 m × n 网格的左上角 (0, 0)。机器人每次只能向下或者向右移动一步，试图达到网格的右下角。问总共有多少条不同的路径？",
    example: "输入：m = 3, n = 7  ->  输出：28\n输入：m = 3, n = 2  ->  输出：3",
    hint: "二维 DP 入门第一题：因为只能往下或往右走，第一行和第一列的所有格子都只有 1 条路径！其余格子 dp[r][c] = dp[r - 1][c] + dp[r][c - 1]。压缩成一维数组 dp = [1] * n 更省空间，每行只需 dp[c] += dp[c - 1]。",
    pitfalls: [
      "二维初始化写 dp = [[1] * n for _ in range(m)]，千万别写成 [[1] * n] * m（浅拷贝会让所有行指向同一个列表！）。"
    ],
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(n)",
    starter: `def unique_paths(m: int, n: int) -> int:
    # 提示：每个格子路径数 = 上面格子 + 左边格子（可用一维 dp = [1] * n 滚动）
    pass
`,
    code: `def unique_paths(m: int, n: int) -> int:
    dp = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            dp[c] += dp[c - 1]
    return dp[-1]`,
    testCode: `
def run_tests(ns):
    if "unique_paths" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 unique_paths(m, n)", "actual": "未找到函数", "error": "请不要修改函数名 unique_paths"}]
    fn = ns["unique_paths"]
    cases = [
        (3, 7, 28),
        (3, 2, 3),
        (1, 1, 1),
    ]
    results = []
    for idx, (m, n, exp) in enumerate(cases, 1):
        try:
            got = fn(m, n)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"m = {m}, n = {n}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"m = {m}, n = {n}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p72-min-path-sum",
    num: "72",
    title: "最小路径和（LeetCode 64）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个包含非负整数的 m × n 网格 grid，请找出一条从左上角到右下角的路径，使得路径上的数字总和为最小（每次只能向下或者向右移动一步）。",
    example: "输入：grid = [[1,3,1],[1,5,1],[4,2,1]]  ->  输出：7（1 -> 3 -> 1 -> 1 -> 1）",
    hint: "直接在 dp 网格上递推：第一行只能从左边累加过来，第一列只能从上边累加过来；中间格子 dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])。",
    pitfalls: [
      "别漏掉先初始化第 0 行和第 0 列的累加和！",
      "如果直接原地改 grid 的话注意别影响别的测试，或者新建一个 dp 二维表更稳。"
    ],
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(m * n)（原地或一维滚动可到 O(n)）",
    starter: `def min_path_sum(grid: list[list[int]]) -> int:
    # 提示：先算第 0 行和第 0 列累加和，再填中间 dp[r][c] = grid[r][c] + min(上, 左)
    pass
`,
    code: `def min_path_sum(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    dp = [[0] * cols for _ in range(rows)]
    dp[0][0] = grid[0][0]
    for r in range(1, rows):
        dp[r][0] = dp[r - 1][0] + grid[r][0]
    for c in range(1, cols):
        dp[0][c] = dp[0][c - 1] + grid[0][c]
    for r in range(1, rows):
        for c in range(1, cols):
            dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])
    return dp[-1][-1]`,
    testCode: `
def run_tests(ns):
    if "min_path_sum" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 min_path_sum(grid)", "actual": "未找到函数", "error": "请不要修改函数名 min_path_sum"}]
    fn = ns["min_path_sum"]
    cases = [
        ([[1, 3, 1], [1, 5, 1], [4, 2, 1]], 7),
        ([[1, 2, 3], [4, 5, 6]], 12),
    ]
    results = []
    for idx, (raw, exp) in enumerate(cases, 1):
        try:
            got = fn([r.copy() for r in raw])
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"grid = {raw}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"grid = {raw}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p73-longest-common-subsequence",
    num: "73",
    title: "最长公共子序列（LeetCode 1143）",
    topic: "动态规划",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定两个字符串 text1 和 text2，返回这两个字符串的最长「公共子序列」的长度（子序列不要求连续，如 \"ace\" 是 \"abcde\" 的子序列）。",
    example: '输入：text1 = "abcde", text2 = "ace"  ->  输出：3（"ace"）\n输入：text1 = "abc", text2 = "def"    ->  输出：0',
    hint: "双串二维 DP 经典模板：开一个 (m + 1) × (n + 1) 的 dp 表，dp[i][j] 表示 text1[:i] 和 text2[:j] 的 LCS 长度。如果 text1[i - 1] == text2[j - 1]，就赚到 1 个公共字符：dp[i][j] = dp[i - 1][j - 1] + 1；否则两边各退一步取较大值：max(dp[i - 1][j], dp[i][j - 1])。",
    pitfalls: [
      "dp 下标 i, j 从 1 开始（0 留给空串），所以取原字符串字符时记得减 1：text1[i - 1] == text2[j - 1]！",
      "用 (m + 1) × (n + 1) 多开一行一列全 0，可以彻底免除第 0 行、第 0 列的繁琐初始化。"
    ],
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(m * n)",
    starter: `def longest_common_subsequence(text1: str, text2: str) -> int:
    # 提示：开 (m+1) x (n+1) 的 dp 表，字符相等取左上角 + 1，不等取 max(上, 左)
    pass
`,
    code: `def longest_common_subsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
    testCode: `
def run_tests(ns):
    if "longest_common_subsequence" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 longest_common_subsequence(text1, text2)", "actual": "未找到函数", "error": "请不要修改函数名 longest_common_subsequence"}]
    fn = ns["longest_common_subsequence"]
    cases = [
        ("abcde", "ace", 3),
        ("abc", "abc", 3),
        ("abc", "def", 0),
    ]
    results = []
    for idx, (s1, s2, exp) in enumerate(cases, 1):
        try:
            got = fn(s1, s2)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"text1 = {s1!r}, text2 = {s2!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"text1 = {s1!r}, text2 = {s2!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p74-edit-distance",
    num: "74",
    title: "编辑距离（LeetCode 72）",
    topic: "动态规划",
    difficulty: "困难",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你两个单词 word1 和 word2，请返回将 word1 转换成 word2 所使用的最少操作数（每次可以插入、删除或替换一个字符；字节/快手压轴动规名题）。",
    example: '输入：word1 = "horse", word2 = "ros"        ->  输出：3（horse -> rorse -> rose -> ros）\n输入：word1 = "intention", word2 = "execution" ->  输出：5',
    hint: "和 LCS 同款 (m + 1) × (n + 1) 二维 DP：dp[i][j] 表示把 word1[:i] 变成 word2[:j] 的最少步数。第 0 行 dp[0][j] = j（全靠插入），第 0 列 dp[i][0] = i（全靠删除）。如果 word1[i - 1] == word2[j - 1]，不用操作 dp[i][j] = dp[i - 1][j - 1]；否则取删除 dp[i - 1][j]、插入 dp[i][j - 1]、替换 dp[i - 1][j - 1] 三者最小值再 + 1。",
    pitfalls: [
      "千万别忘了初始化第 0 行（dp[0][j] = j）和第 0 列（dp[i][0] = i），空串变长度为 k 的串需要 k 步！",
      "三个状态对应得清清楚楚：dp[i-1][j] 是删 word1[i-1]，dp[i][j-1] 是插 word2[j-1]，dp[i-1][j-1] 是直接替换。"
    ],
    timeComplexity: "O(m * n)",
    spaceComplexity: "O(m * n)",
    starter: `def min_distance(word1: str, word2: str) -> int:
    # 提示：二维 dp 表，相等取左上角；不等取 1 + min(上[删], 左[插], 左上[替])
    pass
`,
    code: `def min_distance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]`,
    testCode: `
def run_tests(ns):
    if "min_distance" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 min_distance(word1, word2)", "actual": "未找到函数", "error": "请不要修改函数名 min_distance"}]
    fn = ns["min_distance"]
    cases = [
        ("horse", "ros", 3),
        ("intention", "execution", 5),
        ("", "a", 1),
    ]
    results = []
    for idx, (w1, w2, exp) in enumerate(cases, 1):
        try:
            got = fn(w1, w2)
            ok = (got == exp)
            results.append({"name": f"用例 {idx}", "passed": ok, "input": f"word1 = {w1!r}, word2 = {w2!r}", "expected": repr(exp), "actual": repr(got), "error": None})
        except Exception as e:
            results.append({"name": f"用例 {idx}", "passed": False, "input": f"word1 = {w1!r}, word2 = {w2!r}", "expected": repr(exp), "actual": "运行报错", "error": f"{type(e).__name__}: {e}"})
    return results
`
  },
  {
    id: "p75-single-number",
    num: "75",
    title: "只出现一次的数字（LeetCode 136）",
    topic: "技巧",
    difficulty: "简单",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个非空整数数组 nums，除了某个元素只出现一次以外，其余每个元素均出现两次。找出那个只出现了一次的元素（要求时间 O(n)、空间 O(1)）。",
    example: "输入：nums = [2, 2, 1]        ->  输出：1\n输入：nums = [4, 1, 2, 1, 2]  ->  输出：4",
    hint: "异或运算 ^ 的神奇性质：① 自己异或自己等于 0（a ^ a = 0）；② 任何数异或 0 还是自己（a ^ 0 = a）；③ 满足交换律和结合律。把数组里所有数全部异或起来，成对的数两两抵消成 0，最后剩下的就是落单的那个数！",
    pitfalls: [
      "用 set 或 dict 会占 O(n) 额外空间，不符合题目 O(1) 空间的进阶要求；记住 ans ^= num 就 3 行搞定。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def single_number(nums: list[int]) -> int:
    # 提示：把所有数字全部异或起来（ans ^= num），成对的数字会抵消成 0
    pass
`,
    code: `def single_number(nums: list[int]) -> int:
    ans = 0
    for num in nums:
        ans ^= num
    return ans`,
    testCode: `
def run_tests(ns):
    if "single_number" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 single_number(nums)", "actual": "未找到函数", "error": "请不要修改函数名 single_number"}]
    fn = ns["single_number"]
    cases = [
        ([2, 2, 1], 1),
        ([4, 1, 2, 1, 2], 4),
        ([1], 1),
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
    id: "p76-majority-element",
    num: "76",
    title: "多数元素（LeetCode 169）",
    topic: "技巧",
    difficulty: "简单",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个大小为 n 的数组 nums，返回其中的多数元素（多数元素是指在数组中出现次数严格大于 ⌊n/2⌋ 的元素，假设数组非空且总是存在多数元素）。",
    example: "输入：nums = [3, 2, 3]              ->  输出：3\n输入：nums = [2, 2, 1, 1, 1, 2, 2]  ->  输出：2",
    hint: "Boyer-Moore 摩尔投票法（O(1) 空间神技）：想象不同阵营互相「一换一」抵消！维护候选人 candidate 和票数 count = 0：如果 count == 0，换当前数当候选人；如果 num == candidate 就 count += 1，否则 count -= 1。因为多数元素超过一半，最后站着的一定是它！",
    pitfalls: [
      "面试常追问「能不能 O(1) 空间解决」，如果只写 Counter(nums) 或排序只能拿及格分，写出摩尔投票直接满分。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def majority_element(nums: list[int]) -> int:
    # 提示：摩尔投票法（不同数字一换一抵消），count == 0 时换候选人
    pass
`,
    code: `def majority_element(nums: list[int]) -> int:
    candidate = None
    count = 0
    for num in nums:
        if count == 0:
            candidate = num
        count += 1 if num == candidate else -1
    return candidate`,
    testCode: `
def run_tests(ns):
    if "majority_element" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 majority_element(nums)", "actual": "未找到函数", "error": "请不要修改函数名 majority_element"}]
    fn = ns["majority_element"]
    cases = [
        ([3, 2, 3], 3),
        ([2, 2, 1, 1, 1, 2, 2], 2),
        ([1], 1),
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
    id: "p77-sort-colors",
    num: "77",
    title: "颜色分类（LeetCode 75）",
    topic: "技巧",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个包含红色（0）、白色（1）和蓝色（2）共 n 个元素的数组 nums，原地对它们进行排序，使得相同颜色的元素相邻，并按照 0、1、2 的顺序排列（荷兰国旗问题，要求一趟扫描 O(1) 空间，不能调 sort()）。",
    example: "输入：nums = [2, 0, 2, 1, 1, 0]  ->  原地变为：[0, 0, 1, 1, 2, 2]\n输入：nums = [2, 0, 1]           ->  原地变为：[0, 1, 2]",
    hint: "三指针（荷兰国旗划分）：p0 指向下一个 0 的位置（从 0 开始），p2 指向下一个 2 的位置（从 n - 1 开始），cur 从 0 扫到 p2。① 若 nums[cur] == 0：和 p0 换，p0 += 1 且 cur += 1；② 若 nums[cur] == 2：和 p2 换，p2 -= 1，但 cur 不能动（换过来的数还没检查！）；③ 若为 1：cur += 1。",
    pitfalls: [
      "最经典高频坑：和右边的 p2 交换后，千万不能执行 cur += 1！因为从 p2 换过来的元素可能是 0 或 2，下一轮必须留在原地继续检查一次；而从左边 p0 换过来的只可能是 1（早已检查过），所以可以放心 cur += 1。",
      "循环条件是 while cur <= p2:（带等号！）。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def sort_colors(nums: list[int]) -> None:
    # 提示：三指针 p0, cur, p2（和 p2 换完后 cur 不能 +1！）
    pass
`,
    code: `def sort_colors(nums: list[int]) -> None:
    p0, cur, p2 = 0, 0, len(nums) - 1
    while cur <= p2:
        if nums[cur] == 0:
            nums[p0], nums[cur] = nums[cur], nums[p0]
            p0 += 1
            cur += 1
        elif nums[cur] == 2:
            nums[cur], nums[p2] = nums[p2], nums[cur]
            p2 -= 1
        else:
            cur += 1`,
    testCode: `
def run_tests(ns):
    if "sort_colors" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 sort_colors(nums)", "actual": "未找到函数", "error": "请不要修改函数名 sort_colors"}]
    fn = ns["sort_colors"]
    cases = [
        ([2, 0, 2, 1, 1, 0], [0, 0, 1, 1, 2, 2]),
        ([2, 0, 1], [0, 1, 2]),
        ([1, 2, 0], [0, 1, 2]),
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
    id: "p78-next-permutation",
    num: "78",
    title: "下一个排列（LeetCode 31）",
    topic: "技巧",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给你一个整数数组 nums，原地找出 nums 的下一个字典序更大的排列；如果不存在更大的排列（已是降序最大），则重排为最小的升序排列（必须原地修改）。",
    example: "输入：nums = [1, 2, 3]  ->  原地变为：[1, 3, 2]\n输入：nums = [3, 2, 1]  ->  原地变为：[1, 2, 3]\n输入：nums = [1, 1, 5]  ->  原地变为：[1, 5, 1]",
    hint: "固定三步法：① 从后往前找第一个「降序拐点」i（满足 nums[i] < nums[i + 1]）；② 如果找到了（i >= 0），再从后往前找第一个比 nums[i] 大的数 nums[j]，交换 nums[i] 和 nums[j]；③ 把 i + 1 到末尾这一段（此时必为降序）直接双指针反转成升序！",
    pitfalls: [
      "为什么第 3 步只要反转就行，不用 sort()？因为 i 后面本来就是严格/非严格降序，交换后依然保持降序，双指针原地反转就能直接变成最小升序且保持 O(1) 空间！",
      "如果整个数组本来就是最大降序（如 [3, 2, 1]），第 1 步走完 i = -1，跳过第 2 步直接执行第 3 步把 [0, n - 1] 整体反转即可。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def next_permutation(nums: list[int]) -> None:
    # 提示：1) 从右找第一个 nums[i] < nums[i+1]；2) 从右找第一个 > nums[i] 交换；3) 反转 i+1 到末尾
    pass
`,
    code: `def next_permutation(nums: list[int]) -> None:
    n = len(nums)
    i = n - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1

    if i >= 0:
        j = n - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]

    left, right = i + 1, n - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1`,
    testCode: `
def run_tests(ns):
    if "next_permutation" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 next_permutation(nums)", "actual": "未找到函数", "error": "请不要修改函数名 next_permutation"}]
    fn = ns["next_permutation"]
    cases = [
        ([1, 2, 3], [1, 3, 2]),
        ([3, 2, 1], [1, 2, 3]),
        ([1, 1, 5], [1, 5, 1]),
        ([1, 3, 2], [2, 1, 3]),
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
    id: "p79-find-duplicate-number",
    num: "79",
    title: "寻找重复数（LeetCode 287）",
    topic: "技巧",
    difficulty: "中等",
    batch: "Hot 100",
    status: "new",
    dateAdded: "2026-12-17",
    description: "给定一个包含 n + 1 个整数的数组 nums，其数字都在 [1, n] 范围内，可知至少存在一个重复的整数。假设 nums 只有一个重复的整数（可能出现 2 次或更多次），请找出这个重复的数（要求不修改原数组且只用 O(1) 额外空间）。",
    example: "输入：nums = [1, 3, 4, 2, 2]  ->  输出：2\n输入：nums = [3, 1, 3, 4, 2]  ->  输出：3",
    hint: "把数组下标当作跳跃关系 i -> nums[i]，因为有重复数字，必然会跳进同一个位置形成环！「龟兔快慢指针」两阶段：① slow 每次跳 1 步（slow = nums[slow]），fast 每次跳 2 步（fast = nums[nums[fast]]），直到相遇；② 把 slow 放回起点 0，之后两人每次各走 1 步，再次相遇点就是重复数！（也可对值域 [1, n] 做二分查找）",
    pitfalls: [
      "题目限制「不能修改原数组」且「O(1) 空间」，所以不能 sort() 也不能建 set()；但如果不习惯快慢指针，对值域 [1, n] 统计小于等于 mid 的个数做二分也是 O(1) 空间正解！",
      "第一阶段循环必须先跳一步再判断 slow == fast（do-while 模式），不能一上来就 while slow != fast:（因为初始都是 0）。"
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    starter: `def find_duplicate(nums: list[int]) -> int:
    # 提示：把 i -> nums[i] 看成跳跃路径，快慢指针找入环点（或值域二分）
    pass
`,
    code: `def find_duplicate(nums: list[int]) -> int:
    slow = fast = 0
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    slow = 0
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow`,
    testCode: `
def run_tests(ns):
    if "find_duplicate" not in ns:
        return [{"name": "函数检查", "passed": False, "input": "-", "expected": "定义 find_duplicate(nums)", "actual": "未找到函数", "error": "请不要修改函数名 find_duplicate"}]
    fn = ns["find_duplicate"]
    cases = [
        ([1, 3, 4, 2, 2], 2),
        ([3, 1, 3, 4, 2], 3),
        ([3, 3, 3, 3, 3], 3),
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
  }
  // <!-- APPEND_NEW_PROBLEMS_HERE -->
];
