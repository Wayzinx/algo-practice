"""
Python 刷题基础练习 01：set / dict / defaultdict(list)

使用方式：
1. 在下面 3 个函数中把 `pass` 替换成你的代码（可以先只做第 1 题）
2. 保存文件后，直接告诉我“写好了”，或者在终端运行：python3 practice_01.py
"""

from collections import defaultdict


# ==========================================
# 第 1 题：判断有没有重复元素（练 set）
# 示例：[1, 2, 3, 1] -> True；[1, 2, 3, 4] -> False
# ==========================================
def contains_duplicate(nums: list[int]) -> bool:
    nunset = set(nums)
    if len(nunset) != len(nums) :
        return True
    else:
        return False


# ==========================================
# 第 2 题：两数之和（练 dict）
# 找出相加等于 target 的两个数，返回它们的下标
# 示例：nums = [2, 7, 11, 15], target = 9 -> [0, 1]
# 提示：边遍历边用 seen = {} 记住 “见过的数字 -> 它的下标”
# ==========================================
def two_sum(nums: list[int], target: int) -> list[int]:
    numdict = {}
    for i, num in enumerate(nums):
        if target - num in numdict:
            return [numdict[target - num], i]
        numdict[num] = i


# ==========================================
# 第 3 题：按长度把单词分组（练 defaultdict(list) / .append）
# 示例：["cat", "dog", "apple", "hi"] -> {3: ["cat", "dog"], 5: ["apple"], 2: ["hi"]}
# ==========================================
def group_by_length(words: list[str]) -> dict[int, list[str]]:
    result = defaultdict(list)
    for i, word in enumerate(words):
        length = len(word)
        result[length].append(word)
    return result


# ==========================================
# 下方为自动测试代码，不需要修改
# ==========================================
def _run_tests() -> None:
    print("=== 开始测试 ===")

    # 测试第 1 题
    try:
        cases_1 = [
            ([1, 2, 3, 1], True),
            ([1, 2, 3, 4], False),
            ([], False),
            ([5, 5], True),
        ]
        if contains_duplicate([1, 2, 3, 1]) is None:
            print("第 1 题：⏳ 未完成")
        else:
            for nums, expected in cases_1:
                got = contains_duplicate(nums)
                assert got == expected, f"输入 {nums}，期望 {expected}，实际得到 {got}"
            print("第 1 题：✅ 全部通过！")
    except Exception as e:
        print(f"第 1 题：❌ {e}")

    # 测试第 2 题
    try:
        cases_2 = [
            ([2, 7, 11, 15], 9, [0, 1]),
            ([3, 2, 4], 6, [1, 2]),
            ([3, 3], 6, [0, 1]),
        ]
        if two_sum([2, 7, 11, 15], 9) is None:
            print("第 2 题：⏳ 未完成")
        else:
            for nums, target, expected in cases_2:
                got = two_sum(nums, target)
                assert isinstance(got, list) and sorted(got) == expected, (
                    f"输入 nums={nums}, target={target}，期望下标 {expected}，实际得到 {got}"
                )
            print("第 2 题：✅ 全部通过！")
    except Exception as e:
        print(f"第 2 题：❌ {e}")

    # 测试第 3 题
    try:
        cases_3 = [
            (["cat", "dog", "apple", "hi"], {3: ["cat", "dog"], 5: ["apple"], 2: ["hi"]}),
            ([], {}),
            (["a", "b", "cd"], {1: ["a", "b"], 2: ["cd"]}),
        ]
        if group_by_length(["cat", "dog"]) is None:
            print("第 3 题：⏳ 未完成")
        else:
            for words, expected in cases_3:
                got = group_by_length(words)
                assert dict(got) == expected, f"输入 {words}，期望 {expected}，实际得到 {got}"
            print("第 3 题：✅ 全部通过！")
    except Exception as e:
        print(f"第 3 题：❌ {e}")


if __name__ == "__main__":
    _run_tests()
