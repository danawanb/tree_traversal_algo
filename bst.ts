class BinarySearchTree<T> {
    val: T;
    left?: BinarySearchTree<T>;
    right?: BinarySearchTree<T>;

    constructor(val: T) {
        this.val = val;
        this.left = undefined;
        this.right = undefined;
    }
}

function insert(
    cur: BinarySearchTree<number> | undefined,
    value: number,
): void {
    if (!cur) {
        return;
    }

    if (cur.val == value) {
        return;
    }
    if (cur.val > value) {
        if (!cur.left) {
            cur.left = new BinarySearchTree(value);
        } else {
            insert(cur.left, value);
        }
    }

    if (cur.val < value) {
        if (!cur.right) {
            cur.right = new BinarySearchTree(value);
            cur;
        } else {
            insert(cur.right, value);
        }
    }
}

function deleteVal(
    curr: BinarySearchTree<number> | undefined,
    value: number,
): BinarySearchTree<number> | undefined {
    if (!curr) {
        return curr;
    }

    if (value < curr.val) {
        curr.left = deleteVal(curr.left, value);
    }

    if (value > curr.val) {
        curr.right = deleteVal(curr.right, value);
    }

    //node with no child
    if (
        value == curr.val && curr.left == undefined && curr.right == undefined
    ) {
        curr = undefined;
        return curr;
    } // one child
    else if (
        value == curr.val && curr.right == undefined
    ) {
        curr = curr.left;
        return curr;
    } //one child
    else if (
        value == curr.val && curr.left == undefined
    ) {
        curr = curr.right;
        return curr;
    } // two children
    else if (
        value == curr.val && curr.left != undefined && curr.right != undefined
    ) {
        const succesor = inordersuccesor(curr.right);
        if (succesor) {
            curr.val = succesor.val;
            curr.right = deleteVal(curr.right, succesor.val);
        }
        return curr;
    }
}

function inordersuccesor(
    root: BinarySearchTree<number> | undefined,
): BinarySearchTree<number> | undefined {
    if (!root) {
        return root;
    }

    if (root.left == undefined) {
        return root;
    }

    root = inordersuccesor(root.left);
    return root;
}

let root = new BinarySearchTree(7);
insert(root, 4);
insert(root, 9);
insert(root, 10);
insert(root, 5);
console.log(root);

deleteVal(root, 9);
console.log(root);
