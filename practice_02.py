"""
Python 刷题基础练习 02：循环边界与双指针（冒泡排序 / 移动零 / 压缩字符串）

使用方式：
1. 在下面 3 个函数中把 `pass` 替换成你的代码（建议一道一道攻克）
2. 保存文件后，直接告诉我“写好了”，或者在终端运行：python3 practice_02.py
"""

import inspect


# ==========================================
# 第 1 题：手写冒泡排序（练双层循环 & 边界）
# 将整数列表 nums 从小到大排序并返回（原地排序后 return nums）
# 示例：[5, 1, 4, 2, 8] -> [1, 2, 4, 5, 8]
#
# 思路提示：
# - 每一轮从头开始比较相邻的两个数 nums[j] 和 nums[j + 1]
# - 如果左边 > 右边，就交换它们：nums[j], nums[j + 1] = nums[j + 1], nums[j]
# - 第 i 轮结束后，末尾已经有 i + 1 个最大数排好序了，所以内层循环范围是 range(n - 1 - i)
# ==========================================
def bubble_sort(nums: list[int]) -> list[int]:
    for i in range(len(nums)-1):
        swap = False
        for j in range(len(nums) - i- 1):
            if nums[j] > nums[j+1]:
                nums[j], nums[j+1] = nums[j+1], nums[j]
                swap = True
        if not swap:
            break
    return nums


# ==========================================
# 第 2 题：移动零（LeetCode 283，练快慢双指针）
# 原地修改 nums，将所有 0 移动到数组末尾，同时保持非零元素的相对顺序（不需要返回值）
# 示例：nums = [0, 1, 0, 3, 12] -> 修改后 nums 变为 [1, 3, 12, 0, 0]
#
# 思路提示：
# - slow 指向“下一个非零元素该放的位置”，初始为 0
# - fast 从 0 遍历到末尾：只要 nums[fast] != 0，就把 nums[slow] 和 nums[fast] 交换，然后 slow += 1
# ==========================================
def move_zeroes(nums: list[int]) -> None:
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            nums[fast], nums[slow] = nums[slow], nums[fast]
            slow += 1
    return nums






# ==========================================
# 第 3 题：压缩字符串（LeetCode 443，练读写双指针）
# 原地压缩 chars，返回压缩后的新长度
# 示例 1：["a", "a", "b", "b"] -> 前 4 位变为 ["a", "2", "b", "2"]，返回 4
# 示例 2：["a"] -> ["a"]，返回 1（出现 1 次不写数字）
# 示例 3：["a", "b", "b", ...(12个b)] -> 前 4 位变为 ["a", "b", "1", "2"]，返回 4
#
# 思路提示：
# - read 负责数当前连续相同字符有多少个（start = read，内层 while 往后滑）
# - write 负责往 chars[write] 写字符；如果 count > 1，再逐位写入 str(count)
# ==========================================
def compress(chars: list[str]) -> int:
    fast, slow = 0, 0
    while fast < len(chars):
        start = fast
        ch = chars[fast]
        while fast < len(chars) and chars[fast] == ch:
            fast += 1
        count = fast - start
        chars[slow] = ch
        slow += 1
        if count > 1:
            for digit in str(count):
                chars[slow] = digit
                slow += 1
    return slow



# ==========================================
# 下方为自动测试代码，不需要修改
# ==========================================
def _is_unfinished(fn) -> bool:
    lines = [
        line.strip()
        for line in inspect.getsource(fn).splitlines()[1:]
        if line.strip() and not line.strip().startswith("#")
    ]
    return lines == ["pass"]


def _run_tests() -> None:
    print("=== 开始测试 ===")

    # 测试第 1 题
    try:
        if _is_unfinished(bubble_sort):
            print("第 1 题（冒泡排序）：⏳ 未完成")
        else:
            cases_1 = [
                ([5, 1, 4, 2, 8], [1, 2, 4, 5, 8]),
                ([3, 2, 1], [1, 2, 3]),
                ([1], [1]),
                ([], []),
                ([2, 2, 1, 1], [1, 1, 2, 2]),
            ]
            for raw, expected in cases_1:
                nums = raw.copy()
                res = bubble_sort(nums)
                got = nums if res is None else res
                assert got == expected, f"输入 {raw}，期望 {expected}，实际得到 {got}"
            print("第 1 题（冒泡排序）：✅ 全部通过！")
    except Exception as e:
        print(f"第 1 题（冒泡排序）：❌ {e}")

    # 测试第 2 题
    try:
        if _is_unfinished(move_zeroes):
            print("第 2 题（移动零）：⏳ 未完成")
        else:
            cases_2 = [
                ([0, 1, 0, 3, 12], [1, 3, 12, 0, 0]),
                ([0], [0]),
                ([1, 2, 3], [1, 2, 3]),
                ([0, 0, 1], [1, 0, 0]),
            ]
            for raw, expected in cases_2:
                nums = raw.copy()
                move_zeroes(nums)
                assert nums == expected, f"输入 {raw}，期望 {expected}，实际得到 {nums}"
            print("第 2 题（移动零）：✅ 全部通过！")
    except Exception as e:
        print(f"第 2 题（移动零）：❌ {e}")

    # 测试第 3 题
    try:
        if _is_unfinished(compress):
            print("第 3 题（压缩字符串）：⏳ 未完成")
        else:
            cases_3 = [
                (["a", "a", "b", "b"], 4, ["a", "2", "b", "2"]),
                (["a"], 1, ["a"]),
                (["a"] + ["b"] * 12, 4, ["a", "b", "1", "2"]),
                (["a", "a", "b", "b", "c", "c", "c"], 6, ["a", "2", "b", "2", "c", "3"]),
            ]
            for raw, exp_len, exp_prefix in cases_3:
                chars = raw.copy()
                got_len = compress(chars)
                assert got_len == exp_len, (
                    f"输入 {raw}，期望长度 {exp_len}，实际返回长度 {got_len}"
                )
                assert chars[:got_len] == exp_prefix, (
                    f"输入 {raw}，期望前 {exp_len} 位为 {exp_prefix}，实际为 {chars[:got_len]}"
                )
            print("第 3 题（压缩字符串）：✅ 全部通过！")
    except Exception as e:
        print(f"第 3 题（压缩字符串）：❌ {e}")


if __name__ == "__main__":
    _run_tests()
