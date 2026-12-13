// Select the new and strengthened inequalities relative to the earlier stage.
#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv) {
    unordered_map<string,int> m;
    string s;
    if (argc<3)return 1;
    ifstream seed(argv[1]);
    if(!seed)return 1;
    while(getline(seed,s)){
        size_t p=s.find(' ');
        m.emplace(s.substr(0,p),stoi(s.substr(p+1,4)));
    }
    for(int j=2;j<argc;j++){
        ifstream f(argv[j]);if(!f)return 1;
        while(getline(f,s)){
            size_t p=s.find(' ');
            string n=s.substr(0,p);
            int h=stoi(s.substr(p+1,4));
            if(m[n]<h){cout<<s<<"\n";m[n]=h;}
        }
    }
}
