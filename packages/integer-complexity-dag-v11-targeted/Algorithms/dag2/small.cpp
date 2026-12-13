#define main original_replay_main
#include "../replay.cpp"
#undef main
int main(){load();buildSmall();for(int i=0;i<=S;i++){unsigned char c=i?small[i]:0;cout.write(reinterpret_cast<char*>(&c),1);}return !cout;}
