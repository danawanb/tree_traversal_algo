class BinaryTree<T> {
    val: T;
    left?: BinaryTree<T>;
    right?: BinaryTree<T>;

    constructor(val: T) {
        this.val = val;
        this.left = undefined;
        this.right = undefined;
    }
}

function walkpres(root: BinaryTree<string> | undefined, res: string[]): void {
    if (!root) {
        return;
    }

    res.push(root.val);
    walkpres(root.left, res);
    walkpres(root.right, res);
}

function preorders(root: BinaryTree<string>): string[] {
    const res: string[] = [];
    walkpres(root, res);
    return res;
}

function walkins(root: BinaryTree<string> | undefined, res: string[]): void {
    if (!root) {
        return;
    }
    walkins(root.left, res);
    res.push(root.val);
    walkins(root.right, res);
}

function inorders(root: BinaryTree<string>): string[] {
    const res: string[] = [];
    walkins(root, res);
    return res;
}

function walkposts(root: BinaryTree<string> | undefined, res: string[]): void {
    if (!root) {
        return;
    }
    walkposts(root.left, res);
    walkposts(root.right, res);
    res.push(root.val);
}

function postorders(root: BinaryTree<string>): string[] {
    const res: string[] = [];
    walkposts(root, res);
    return res;
}

//algoritma tree kategori
const kat = new BinaryTree("kategori");
kat.left = new BinaryTree("elektronik");
kat.right = new BinaryTree("pakaian");
kat.left.left = new BinaryTree("gadget");
kat.left.right = new BinaryTree("komputer");
kat.right.left = new BinaryTree("pria");
kat.right.right = new BinaryTree("wanita");
kat.left.left.left = new BinaryTree("smartphone");
kat.left.left.right = new BinaryTree("tablet");
kat.left.right.left = new BinaryTree("laptop");
kat.left.right.right = new BinaryTree("desktop");
kat.right.left.left = new BinaryTree("kemeja");
kat.right.left.right = new BinaryTree("celana");
kat.right.right.left = new BinaryTree("dress");
kat.right.right.right = new BinaryTree("rok");

console.log("kategori \n");
console.log("preorder");
const ress = preorders(kat);
console.log(ress);

console.log("inorder");
const ressin = inorders(kat);
console.log(ressin);

console.log("postorder");
const resspost = postorders(kat);
console.log(resspost);

console.log("\n");
//urutan harga
const bin = new BinaryTree(500);
bin.left = new BinaryTree(300);
bin.right = new BinaryTree(800);
bin.left.left = new BinaryTree(100);
bin.left.right = new BinaryTree(400);
bin.right.left = new BinaryTree(600);
bin.right.right = new BinaryTree(900);

function walkpre(root: BinaryTree<number> | undefined, res: number[]): void {
    if (!root) {
        return;
    }

    res.push(root.val);
    walkpre(root.left, res);
    walkpre(root.right, res);
}

function preorder(root: BinaryTree<number>): number[] {
    const res: number[] = [];
    walkpre(root, res);
    return res;
}

function walkin(root: BinaryTree<number> | undefined, res: number[]): void {
    if (!root) {
        return;
    }
    walkin(root.left, res);
    res.push(root.val);
    walkin(root.right, res);
}

function inorder(root: BinaryTree<number>): number[] {
    const res: number[] = [];
    walkin(root, res);
    return res;
}

function walkpost(root: BinaryTree<number> | undefined, res: number[]): void {
    if (!root) {
        return;
    }
    walkin(root.left, res);
    walkin(root.right, res);
    res.push(root.val);
}

function postorder(root: BinaryTree<number>): number[] {
    const res: number[] = [];
    walkpost(root, res);
    return res;
}

console.log("urutan harga \n");
console.log("preorder");
const res = preorder(bin);
console.log(res);

console.log("inorder");
const resin = inorder(bin);
console.log(resin);

console.log("postorder");
const respost = postorder(bin);
console.log(respost);
